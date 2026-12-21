import prisma from "./prisma.ts";

class ChatsDb {
    public async getAllChatsForUser(id: number) {
        const res = await prisma.chats.findMany({
            where: {
                userId: id
            }
        })

        return res
    }

    public async getChat(userId: number, chatId: number) {
        const res = await prisma.chats.findMany({
            where: {
                id: chatId,
                userId: userId
            }
        })

        return res
    }

    public async createChat(userId: number,usingContext?: boolean) {
        usingContext = usingContext || false
        const res = await prisma.chats.create({
            data: {
                title: "new chat",
                userId: userId,
                usingContext: Number(usingContext)
            }
        })

        return res
    }

    public async updateChatTitle(newTitle: string, chatId: number, userId: number) {
        const res = await prisma.chats.updateMany({
            where: {
                id: chatId,
                userId: userId
            },
            data: {
                title: newTitle
            }
        });

        if (res.count === 0) {
            throw new Error("Czat nie istnieje lub brak uprawnień");
        }

        return res;
    }

    public async updateModifiedChat(chatId: number) {
        const now = new Date()
        const res = await prisma.chats.update({
            where: {
                id: chatId,
            },
            data: {
                lastUpdate: now
            }
        });
        return res
    }

    public async deleteChat(chatId: number, userId: number) {
        const res = await prisma.chats.deleteMany({
            where: {
                id: chatId,
                userId: userId
            }
        })

        if (res.count === 0) {
            throw new Error("Czat nie istnieje lub brak uprawnień");
        }

        return res
    }

    public async pinChat(chatId:number,userId:number,pinned: boolean){
        const res = await prisma.chats.updateMany({
            where: {
                id: chatId,
                userId: userId
            },
            data: {
                pinned: pinned ? 1 : 0
            }
        });
        return res
    }

    public async toggleContext(chatId:number, userId:number, toggled: boolean){
        const res = await prisma.chats.updateMany({
            where:{
                id:chatId,
                userId: userId
            },
            data:{
                usingContext: toggled ? 1 : 0
            }
        })
        return res
    }
    
}

const chatsDb = new ChatsDb
export default chatsDb