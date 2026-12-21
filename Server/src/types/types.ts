import type { Decimal } from '@prisma/client/runtime/client';
import { type Request } from 'express';

export interface TokenPayload {
    id: number;
    email: string;
    sub: Decimal
}

export interface ApiKeyUser {
    id: number;
    keyId: number;
    type: keyType;
}

export interface AuthRequest extends Request {
    user?: TokenPayload | ApiKeyUser;
}


export type LlamaContentText = {
    type: "text"
    text: string
}

type LlamaContentImage = {
    type: "image_url"
    image_url: {
        url: string
    }
}

export type LlamaMessage = {
    role: 'system' | 'user' | 'assistant';
    content: (LlamaContentText | LlamaContentImage)[];
};

export type keyType = "vsCode"

export type keyEntry = {
    id:number,
    type: keyType,
    expiryDate: Date
}