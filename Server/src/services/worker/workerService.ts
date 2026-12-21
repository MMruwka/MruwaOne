import jobsDb from "../../db/jobsDb.ts";
import { executeCrawlerBlock } from "../agent/blocks/crawlerBlock.ts";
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


const workerLoop = async () => {
    const job = await jobsDb.getNextJob()
    if (job == null || job == undefined) {
        setTimeout(() => {
            workerLoop()
        }, 3000);
        return
    }


    try {
        switch (job.step_id) {
            case 1:
                const res = await executeCrawlerBlock({
                    urls: ["https://books.toscrape.com/"],
                    maxPages: 1,
                })
                if (!res.pages) {
                    throw Error("Crawler returned no content")
                }
                break;
                
            case 2:

        }
    }
}