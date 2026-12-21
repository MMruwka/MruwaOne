import { raw, type Request, type Response } from "express";
import ChatbotService from "../services/chatbotService.ts";
import type { AuthRequest, LlamaContentText, LlamaMessage } from "../types/types.ts";
import ChatsDb from "../db/chatsDb.ts";
import MessagesDb from "../db/messagesDb.ts";
import { error } from "node:console";
import { title } from "node:process";
import { llamaService } from "../services/llamaProcessService.ts";
import chatsDb from "../db/chatsDb.ts";
import messagesDb from "../db/messagesDb.ts";
import contextStore from "../db/Stores/contextStore.ts";
import db from "../db/index.ts";



export const handleChatRequest = async (req: AuthRequest, res: Response) => {
    const rawUserMessage = req.body.content;
    const modelId: string = req.body.modelId || "llama";
    console.log("new chat message!")
    const images: string[] = req.body.images || []; 
    const pasteContext = req.body.context || false
    let chatId = Number(req.params.chatId);
    const userId = req.user?.id;
    const chatbotService = new ChatbotService();
    let isNewChat = false;
    const claudeLocked = Number(process.env.LOCK_CLAUDE) == 1 ? true : false
    const generateChatNameClaude = Number(process.env.USE_CLAUDE_FOR_CHAT_NAMES) == 1 ? true : false

    const isClaude = modelId.startsWith("claude");


    if (!rawUserMessage || !chatId || !userId || (chatId < 0 && chatId !== -1)) {
        res.status(400).json({ error: "missing data" });
        return;
    }

    if ((!isClaude || (isClaude && claudeLocked)) && (process.env.USE_EXTERNAL_LLAMA == '0' && !llamaService.isReady)) {
        res.status(503).json("model not ready");
        return;
    }

    if (chatId === -1) {
        console.log("creating new chat")
        try {
            const newChat = await chatsDb.createChat(userId,pasteContext);
            chatId = newChat.id;
            isNewChat = true;
        } catch (error) {
            console.error("Błąd czatu:", error);
            if (!res.headersSent) {
                res.status(500).json({ error: "Błąd serwera wewnętrznego" });
            } else {
                res.end();
            }
            return;
        }
    }

    try {
        const chat = await chatsDb.getChat(userId, chatId);
        if (!chat) {
            res.status(403).json({ error: "access denied" });
            return;
        }

        let userMessage = rawUserMessage

        if (pasteContext) {
            const context = contextStore.consumeContext(userId);
            if (context) {
                userMessage = `${userMessage}\n\n---\nFile: \`${context.fileName}\`\n\`\`\`${context.language}\n${context.code}\n\`\`\``;
            }
        }

        await messagesDb.addMessage({
            role: "user",
            content: userMessage,
            chatId: chatId,
            images: images.join("|")
        });

        const dbHistory = await messagesDb.getMessagesForChat(chatId);

        const chatHistory: LlamaMessage[] = dbHistory.map((msg: any) => ({
            role: msg.role,
            content: [
                { type: "text", text: msg.content },
                ...(msg.images ? msg.images.split("|").filter(Boolean).map((img: string) => ({
                    type: "image_url",
                    image_url: { url: img }
                })) : [])
            ]
        }));

        res.setHeader('X-Chat-ID', chatId.toString());
        res.setHeader('Access-Control-Expose-Headers', 'X-Chat-ID');
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        let fullAssistantResponse = "";

        if (isClaude && !claudeLocked) {
            console.log("using claude")
            const claudeStream = await chatbotService.streamClaudeResponse(chatHistory, modelId);

            for await (const event of claudeStream) {
                if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
                    const token = event.delta.text;
                    fullAssistantResponse += token;

                    const sseFormattedChunk = `data: ${JSON.stringify({
                        choices: [{ delta: { content: token } }]
                    })}\n\n`;

                    res.write(sseFormattedChunk);
                }
            }
            res.write("data: [DONE]\n\n");
        } else {
            // Dotychczasowa logika dla Llamy
            console.log("using llama")
            const stream = await chatbotService.streamLlamaResponse(chatHistory);
            let backendBuffer = "";

            for await (const chunk of stream) {
                res.write(chunk);
                backendBuffer += Buffer.from(chunk).toString('utf-8');
                const parts = backendBuffer.split('\n\n');
                backendBuffer = parts.pop() || "";

                for (const part of parts) {
                    const jsonStr = part.replace(/^data:\s*/, '').trim();
                    if (!jsonStr || jsonStr === '[DONE]') continue;

                    try {
                        const parsed = JSON.parse(jsonStr);
                        const token = parsed.choices[0]?.delta?.content || '';
                        fullAssistantResponse += token;
                    } catch (err) { }
                }
            }
        }

        res.end();

        await messagesDb.addMessage({
            role: "assistant",
            content: fullAssistantResponse,
            chatId: chatId
        });

    } catch (error) {
        console.error("Błąd czatu:", error);
        if (!res.headersSent) {
            res.status(500).json({ error: "Błąd serwera wewnętrznego" });
        } else {
            res.end();
        }
        return;
    }

    if (isNewChat) {
        try {
            let newTitle = "";

            if (isClaude && generateChatNameClaude) {
                newTitle = await chatbotService.generateClaudeTitle(rawUserMessage, modelId);
            } else {
                const titlePrompt: LlamaMessage[] = [
                    {
                        role: "system",
                        content: [{ type: "text", text: "You are an assistant that creates short names for chats. Return ONLY the title itself, without quotes, periods, or unnecessary text. Maximum 4 words." }]
                    },
                    {
                        role: "user",
                        content: [{ type: "text", text: `Summarize this user message in a short title: "${rawUserMessage}"` }]
                    }
                ];

                const titleStream = await chatbotService.streamLlamaResponse(titlePrompt);
                let titleBuffer = "";

                for await (const chunk of titleStream) {
                    titleBuffer += Buffer.from(chunk).toString('utf-8');
                    const parts = titleBuffer.split('\n\n');
                    titleBuffer = parts.pop() || "";

                    for (const part of parts) {
                        const jsonStr = part.replace(/^data:\s*/, '').trim();
                        if (!jsonStr || jsonStr === '[DONE]') continue;
                        try {
                            const parsed = JSON.parse(jsonStr);
                            newTitle += parsed.choices[0]?.delta?.content || '';
                        } catch (err) { }
                    }
                }
            }

            const cleanTitle = newTitle.replace(/["']/g, '').trim();
            if (cleanTitle) {
                await chatsDb.updateChatTitle(cleanTitle, chatId, userId);
            }
        } catch (titleError) {
            console.error("Błąd podczas generowania tytułu przez AI:", titleError);
        }
    }

    await chatsDb.updateModifiedChat(chatId);
};

export const handleGetChatHistory = async (req: AuthRequest, res: Response) => {
    const chatId = Number(req.params.chatId);
    const userId = req.user?.id

    if (!chatId || chatId < 0 || !userId) {
        res.status(400).json({ error: "invalid chat id" })
        return
    }

    try {
        const chat = await chatsDb.getChat(userId, chatId)
        if (!chat) {
            res.status(400).json({ error: "invalid chat id" })
            return
        }
        const dbHistory = await messagesDb.getMessagesForChat(chatId)

        res.status(200).json(dbHistory)
    } catch (err) {
        console.error("error while getting messages for chat: " + err)
        res.status(500).json("error")
    }

}

export const handleGetChats = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user?.id) {
            res.status(400).json("invalid id")
            return
        }

        const chats = await chatsDb.getAllChatsForUser(req.user?.id)
        const chatsStripped = chats.map((chat) => { return ({ id: chat.id, title: chat.title, lastUpdate: chat.lastUpdate,usingContext: chat.usingContext, pinned: chat.pinned }) })
        res.status(200).json(chatsStripped)
    }
    catch (err) {
        console.error("error while getting chats for user: " + err)
        res.status(500).json("error")
    }
}

export const handleRenameChat = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    const chatId = Number(req.params.chatId);
    const { title } = req.body;


    if (!chatId || !title || !userId) {
        res.status(400).json({ error: "Missing data" });
        return;
    }


    try {
        await chatsDb.updateChatTitle(title, chatId, userId);
        res.status(200).json({ success: true });
    }
    catch (error) {
        res.status(403).json({ success: false })
    }

}

export const handleDeleteChat = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    const chatId = Number(req.params.chatId);


    if (!chatId || !userId) {
        res.status(400).json({ error: "Missing data" });
        return;
    }

    try {
        await chatsDb.deleteChat(chatId, userId);
        res.status(200).json({ success: true });
    }
    catch (error) {
        res.status(403).json({ success: false })
    }
}


export const handlePinChat = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    const chatId = Number(req.params.chatId);


    if (!chatId || !userId) {
        res.status(400).json({ error: "Missing data" });
        return;
    }

    try {
        const chat = await chatsDb.getChat(userId, chatId)
        if (!chat) {
            res.status(404).json({ error: "invalid chat id" })
            return
        }

        const result = await chatsDb.pinChat(chatId, userId, !(chat as any).pinned)
        if (result.count == 0) {
            res.status(404).json({ error: "invalid chat id" })
            return
        }

        res.status(200).json({ success: true });
    }
    catch (error) {
        res.status(500).json({ success: false })
    }
}

export function handleUploadContext(req: AuthRequest, res: Response) {
    console.log("recieving context")
    const userId = req.user?.id;
    if (!userId) {
        console.log("context nouser")
        return res.status(401).json({ error: "Brak autoryzacji" });
    }

    

    const { code, fileName, language } = req.body;
    if (typeof code !== "string" || !code.trim()) {
        console.log("empty context")
        return res.status(400).json({ error: "Pusty wycinek kodu" });
    }

    contextStore.setContext(userId, {
        code,
        fileName: fileName || "unknown",
        language: language || "plaintext"
    });

    return res.status(200).json({ ok: true });
}

export async function handleToggleContext(req: AuthRequest, res: Response) {
    const userId = req.user?.id;
    if (!userId) {
        return res.status(401).json({ error: "Brak autoryzacji" });
    }

    const chatId = Number(req.params.chatId);
    if (!chatId || Number.isNaN(chatId)) {
        return res.status(400).json({ error: "Brak poprawnego id czatu" });
    }

    const { toggled } = req.body;
    if (typeof toggled !== "boolean") {
        return res.status(400).json({ error: "Niepoprawna wartość (oczekiwano boolean)" });
    }

    try {
        const result = await db.chats.toggleContext(chatId, userId, toggled);
        if (result.count === 0) {
            return res.status(404).json({ error: "Nie znaleziono czatu" });
        }

        return res.status(200).json({ success: true, toggled });
    } catch (error) {
        console.error("Błąd przełączania kontekstu:", error);
        return res.status(500).json({ error: "Błąd serwera wewnętrznego" });
    }
}