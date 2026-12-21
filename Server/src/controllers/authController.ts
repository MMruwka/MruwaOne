import { type Request, type Response } from 'express';
import GoogleOAuthService from '../services/googleOAuthService.ts';
import { Decimal } from '@prisma/client/runtime/client';
import JwtService from '../services/jwtService.ts';
import usersDb from '../db/usersDb.ts';
import type { AuthRequest } from '../types/types.ts';

export async function handleGoogleLogin(req: Request, res: Response) {
    const { googleToken } = req.body;

    if (!googleToken) {
        return res.status(400).json({ error: "Missing token" });
    }

    const googleOAth = new GoogleOAuthService()
    const jwtService = new JwtService();
    try {
        const payload = await googleOAth.verifyGoogleToken(googleToken)
        const existingUser = await usersDb.getUser(payload.email, Decimal(payload.sub));

        const finalUser = existingUser === -1
            ? await usersDb.addUser(payload.email, Decimal(payload.sub))
            : existingUser;

        if (typeof finalUser === "number") {
            throw new Error("usersDb failure: nie udało się utworzyć ani pobrać użytkownika");
        }

        const localToken = jwtService.generateToken({
            id: finalUser.id,
            email: finalUser.email
        });

        res.cookie('authToken', localToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 30 * 60 * 1000
        });

        res.status(200).json({
            message: "Zalogowano!",
            user: finalUser
        });
        return finalUser
    } catch (error) {
        console.error("auth error: " + error)
        res.status(401).json({ error: "Auth error" });
    }
}
