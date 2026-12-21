import * as cheerio from "cheerio";
import TurndownService from "turndown";
import { fileURLToPath } from "url";


export interface CrawlerInput {
    urls: string[];
    goal?: string;
    platforms?: ("web" | "reddit")[];
    maxPages?: number;
}

export interface CrawledPage {
    url: string;
    platform: "web" | "reddit";
    title: string;
    markdown: string;
    links: { id: number; text: string; url: string }[];
}

export interface CrawlerOutput {
    pages: CrawledPage[];
}

const turndown = new TurndownService({ headingStyle: "atx" });
turndown.addRule("stripHref", {
    filter: "a",
    replacement: (content) => content,
});


async function fetchRedditPage(rawUrl: string): Promise<CrawledPage> {
    const urlObj = new URL(rawUrl);
    // Zamieniamy na .rss zamiast .json
    const subMatch = urlObj.pathname.match(/^\/r\/[^\/]+/);
    if (subMatch) {
        urlObj.pathname = `${subMatch[0]}.rss`;
    } else if (!urlObj.pathname.endsWith(".rss")) {
        urlObj.pathname = urlObj.pathname.replace(/\/$/, "") + ".rss";
    }
    urlObj.searchParams.set("limit", "20");

    const res = await fetch(urlObj.toString(), {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Accept": "application/rss+xml, application/xml, text/xml",
        },
        signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
        throw new Error(`Reddit HTTP ${res.status}`);
    }

    const xml = await res.text();
    const $ = cheerio.load(xml, { xmlMode: true });

    const links: { id: number; text: string; url: string }[] = [];
    const markdownParts: string[] = [];

    $("entry").each((_, el) => {
        const title = $(el).find("title").text().trim();
        const postUrl = $(el).find("link").attr("href") || "";
        const contentHtml = $(el).find("content").text(); // W RSS treść posta jest zakodowanym HTML-em
        const cleanText = turndown.turndown(contentHtml).trim();

        let linkTag = "";
        if (postUrl) {
            const id = links.length + 1;
            links.push({ id, text: title, url: postUrl });
            linkTag = ` [Link: [${id}]]`;
        }

        markdownParts.push(`### ${title}${linkTag}\n${cleanText}`);
    });

    return {
        url: rawUrl,
        platform: "reddit",
        title: `Reddit RSS: ${urlObj.pathname}`,
        markdown: markdownParts.join("\n\n---\n\n").slice(0, 15000),
        links,
    };
}

async function fetchWebPage(rawUrl: string): Promise<CrawledPage> {
    const res = await fetch(rawUrl, {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9,pl;q=0.8",
        },
        signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
        throw new Error(`Web HTTP ${res.status}`);
    }

    const html = await res.text();
    const $ = cheerio.load(html);
    const title = $("title").text().trim() || rawUrl;

    $("script, style, nav, footer, header, iframe, svg, noscript").remove();

    const links: { id: number; text: string; url: string }[] = [];

    $("a[href]").each((_, el) => {
        const href = $(el).attr("href");
        const text = $(el).text().replace(/\s+/g, " ").trim();
        if (!href || !text || href.startsWith("#") || href.startsWith("javascript:")) {
            return;
        }

        try {
            const absoluteUrl = new URL(href, rawUrl).href;
            const id = links.length + 1;
            links.push({ id, text, url: absoluteUrl });
            $(el).text(`${text} [${id}]`);
        } catch {
        }
    });

    const cleanHtml = $("body").html() || "";
    const markdown = turndown.turndown(cleanHtml).slice(0, 15000);

    return {
        url: rawUrl,
        platform: "web",
        title,
        markdown,
        links,
    };
}


export async function executeCrawlerBlock(input: CrawlerInput): Promise<CrawlerOutput> {
    const maxPages = input.maxPages ?? 5;
    const allowedPlatforms = input.platforms ?? ["web", "reddit"];
    const visited = new Set<string>();
    const queue = [...input.urls];
    const pages: CrawledPage[] = [];

    while (queue.length > 0 && pages.length < maxPages) {
        const currentUrl = queue.shift()!;
        if (visited.has(currentUrl)) continue;
        visited.add(currentUrl);

        try {
            const isReddit = currentUrl.includes("reddit.com");

            if (isReddit && allowedPlatforms.includes("reddit")) {
                const page = await fetchRedditPage(currentUrl);
                pages.push(page);
            } else if (!isReddit && allowedPlatforms.includes("web")) {
                const page = await fetchWebPage(currentUrl);
                pages.push(page);
            }
        } catch (error) {
            console.warn(`[CrawlerBlock] Pominięto ${currentUrl}:`, (error as Error).message);
        }
    }

    return { pages };
}