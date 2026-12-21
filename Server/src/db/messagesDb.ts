import type { Prisma } from "../generated/prisma/client.ts";
import type { LlamaMessage } from "../types/types.ts";
import prisma from "./prisma.ts";

class MessagesDb {
    public async getMessagesForChat(chatId: number) {
        const res = await prisma.messages.findMany({
            where: {
                chatId: chatId
            },
            orderBy: {
                created: "asc"
            }
        })

        return res
    }

    public async addMessage(message: Prisma.messagesUncheckedCreateInput){
        const res = await prisma.messages.create({
            data: message
        })

        return res
    }
}

const messagesDb = new MessagesDb()
export default messagesDb