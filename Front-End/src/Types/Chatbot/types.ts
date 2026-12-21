export type ChatbotMessageEntry = {
    role: 'system' | 'user';
    content: string
    images: string

};


export interface ChatEntry {
    id: number
    title: string
    lastUpdate: Date
    pinned: number
    usingContext: number
}
