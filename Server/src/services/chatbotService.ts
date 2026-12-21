import Anthropic from '@anthropic-ai/sdk';
import type { LlamaMessage } from "../types/types.ts";


const anthropic = new Anthropic({
    apiKey: process.env.CC,
});

export default class ChatbotService {

    private llamaAdress = (Number(process.env.USE_EXTERNAL_LLAMA) == 1 && process.env.EXTERNAL_OLLAMA_LLAMA_ADRESS) ? process.env.EXTERNAL_OLLAMA_LLAMA_ADRESS : 'http://127.0.0.1:8080/v1/chat/completions'

    public async streamLlamaResponse(messagesHistory: LlamaMessage[]) {
        const systemPrompt = {
            role: "system",
            content: [
                "You are a Senior Software Architect and Data Analyst.",
                "STRICT RULES:",
                "1. If the user asks for analysis, architecture, or explicitly says 'no code' / 'without code', DO NOT write any code snippets. Respond strictly with concrete field mappings, data relationships, and edge cases.",
                "2. Be direct and concise. Eliminate filler introductions, greetings, and closing remarks like 'I hope this helps'.",
                "3. Analyze every relevant key in the provided JSON thoroughly, including optional fields, nested objects, arrays, and potential edge cases."
            ].join("\n")
        };
        console.log("Wysyłam zapytanie pod adres:", this.llamaAdress);

        const llamaResponse = await fetch(this.llamaAdress, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Pinggy-No-Screen': 'true'
            },
            body: JSON.stringify({
                messages: [systemPrompt, ...messagesHistory],
                stream: true,
                model: "qwen2.5-coder:14b"
            })
        });

        if (!llamaResponse.ok || !llamaResponse.body) {
            const errorBody = await llamaResponse.text().catch(() => 'brak treści');
            throw new Error(`Błąd Llama [${llamaResponse.status}] pod ${this.llamaAdress}: ${errorBody}`);
        }

        return llamaResponse.body;
    }

    private formatMessagesForClaude(chatHistory: LlamaMessage[]): Anthropic.MessageParam[] {
        return chatHistory
            .filter(msg => msg.role !== 'system')
            .map(msg => {
                const contentBlocks: Anthropic.ContentBlockParam[] = msg.content.map((item: any): Anthropic.ContentBlockParam => {
                    if (item.type === 'text') {
                        return { type: 'text', text: String(item.text ?? '') };
                    }
                    if (item.type === 'image_url') {
                        const url: string = item.image_url?.url ?? '';
                        const match = url.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
                        if (match && match[1] && match[2]) {
                            return {
                                type: 'image',
                                source: {
                                    type: 'base64',
                                    media_type: match[1] as "image/jpeg" | "image/png" | "image/gif" | "image/webp",
                                    data: match[2],
                                },
                            };
                        }
                        return {
                            type: 'image',
                            source: {
                                type: 'base64',
                                media_type: 'image/jpeg',
                                data: url,
                            },
                        };
                    }
                    return { type: 'text', text: '' };
                });

                return {
                    role: msg.role === 'assistant' ? 'assistant' : 'user',
                    content: contentBlocks,
                };
            });
    }

    async streamClaudeResponse(chatHistory: LlamaMessage[], modelId: string) {
        const formattedMessages = this.formatMessagesForClaude(chatHistory);

        return await anthropic.messages.create({
            model: modelId,
            max_tokens: 4096,
            messages: formattedMessages,
            stream: true,
        });
    }

    async generateClaudeTitle(userMessage: string, modelId: string): Promise<string> {
        const response = await anthropic.messages.create({
            model: modelId,
            max_tokens: 20,
            system: "You are an assistant that creates short names for chats. Return ONLY the title itself, without quotes, periods, or unnecessary text. Maximum 4 words.",
            messages: [
                { role: "user", content: `Summarize this user message in a short title: "${userMessage}"` }
            ]
        });

        const firstBlock = response.content[0];
        return firstBlock && firstBlock.type === 'text' ? firstBlock.text : "";
    }
}