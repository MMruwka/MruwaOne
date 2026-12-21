import "dotenv/config"; // Ładuje LLAMA_ADRESS z .env
import { executeCrawlerBlock } from "./blocks/crawlerBlock.ts";
import { executeExtractorBlock } from "./blocks/extractorBlock.ts";
import { llamaService } from "../llamaProcessService.ts";

const BooksSchema = {
  type: "object",
  properties: {
    items: {
      type: "array",
      maxItems: 5,
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          price: { type: "string" },
          link_id: { type: "number" },
        },
        required: ["title", "price"],
      },
    },
  },
  required: ["items"],
};

async function runTest() {
  console.log("1. Pobieram stronę przez CrawlerBlock...");
  const crawlResult = await executeCrawlerBlock({
    urls: ["https://books.toscrape.com/"],
    maxPages: 1,
  });

  const page = crawlResult.pages[0];
  if (!page) {
    throw new Error("Crawler nie pobrał żadnej strony.");
  }

  console.log(`-> Pobrano: "${page.title}" (${page.markdown.length} znaków, ${page.links.length} linków)`);
  console.log("2. Wysyłam Markdown do llama.cpp przez ExtractorBlock...");

  const extracted = await executeExtractorBlock({
    markdown: page.markdown,
    instruction:
      "Wyciągnij pierwsze 5 książek widocznych na stronie (tytuł, cenę oraz numer linku [id] z nawiasu kwadratowego).",
    outputSchema: BooksSchema,
  });

  console.log("3. Sukces! Wynik zwalidowany przez Ajv:\n", JSON.stringify(extracted, null, 2));
}

await llamaService.startModel(2)
runTest().catch((err) => {
  console.error("Błąd testu:", err);
  process.exit(1);
});