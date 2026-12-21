export interface CodeContext {
    code: string;
    fileName: string;
    language: string;
    updatedAt: number;
}

class ContextStore {
    private contexts = new Map<number, CodeContext>();
    private readonly TTL_MS = 30 * 60 * 1000; 

    public setContext(userId: number, data: Omit<CodeContext, "updatedAt">): void {
        this.contexts.set(userId, {
            ...data,
            updatedAt: Date.now()
        });
    }

    public getContext(userId: number): CodeContext | null {
        const entry = this.contexts.get(userId);
        if (!entry) return null;

        if (Date.now() - entry.updatedAt > this.TTL_MS) {
            this.contexts.delete(userId);
            return null;
        }

        return entry;
    }

    public clearContext(userId: number): void {
        this.contexts.delete(userId);
    }

    public consumeContext(userId: number) {
    const ctx = this.contexts.get(userId);
    if (ctx) {
        this.contexts.delete(userId);
    }
    return ctx || null;
}
}

const contextStore = new ContextStore();
export default contextStore;