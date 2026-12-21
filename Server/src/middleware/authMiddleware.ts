import { type Request, type Response, type NextFunction } from 'express';
import JwtService from '../services/jwtService.ts';
import type { AuthRequest, keyType, TokenPayload } from '../types/types.ts';
import db from '../db/index.ts';

const jwtService = new JwtService();


export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
    const bypass = process.env.BYPASS_SECRET;
    if (bypass && req.headers['x-bypass-auth'] === bypass) {
        req.user = {
            id: Number(process.env.BYPASS_USER_ID) || 1,
            email: 'torus@local'
        } as TokenPayload;
        return next();
    }
    try {
        const token = req.cookies.authToken;

        if (!token) {
            return res.status(401).json({ error: "acces denied" });
        }

        const result = jwtService.verifyToken(token);

        if (result.needsRenewal) {
            console.log("Token wygasł < 3 min temu. Auto-odnawianie...");

            const newToken = jwtService.generateToken(result.decoded);

            res.cookie('authToken', newToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 30 * 60 * 1000
            });
        }
        req.user = result.decoded as TokenPayload;
        next();

    } catch (error) {
        console.error(error)
        return res.status(401).json({ error: "Session expired" });
    }
}


export function requireApiKey(keyType: keyType) {
    return async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer vsc_")) {
                return res.status(401).json({ error: "Brak lub nieprawidłowy format klucza API" });
            }

            const rawKey = authHeader.slice(7).trim();

            const keyRecord = await db.apiKeys.verifyKey(rawKey, keyType);

            if (!keyRecord) {
                
                return res.status(401).json({ error: "Klucz API jest nieprawidłowy lub wygasł" });
            }

            req.user = { id: keyRecord.userId, keyId: keyRecord.id, type: keyRecord.type };
            next();

        } catch (error) {
            console.error("Błąd weryfikacji klucza API:", error);
            return res.status(500).json({ error: "Błąd serwera podczas autoryzacji" });
        }
    }
}