import type { Response } from "express";
import db from "../db/index.ts";
import type { AuthRequest } from "../types/types.ts";

export async function handleSaveKey(req: AuthRequest, res: Response) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: "Brak autoryzacji" });
        }

        const { id,name, key, expiryDate, type } = req.body;

        if (!expiryDate) {
            return res.status(400).json({ error: "Brak daty wygaśnięcia" });
        }
        if (!id && (!key || typeof key !== "string")) {
            return res.status(400).json({ error: "Brak klucza API" });
        }

        const parsedDate = new Date(expiryDate);
        if (isNaN(parsedDate.getTime())) {
            return res.status(400).json({ error: "Nieprawidłowy format daty" });
        }

        const result = await db.apiKeys.saveKey(
            userId,
            name,
            key,
            parsedDate,
            id ? Number(id) : null
        );

        return res.status(id ? 200 : 201).json(result);
    } catch (error) {
        console.error("Błąd podczas zapisu klucza:", error);
        return res.status(500).json({ error: "Nie udało się zapisać klucza" });
    }
}

export async function handleGetKeys(req: AuthRequest, res: Response) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: "Brak autoryzacji" });
        }

        const { keyid } = req.params;

        if (keyid) {
            const numericId = Number(keyid);
            if (isNaN(numericId)) {
                return res.status(400).json({ error: "Nieprawidłowe ID klucza" });
            }

            const singleKey = await db.apiKeys.getKeyById(numericId, userId);
            if (!singleKey) {
                return res.status(404).json({ error: "Nie znaleziono klucza" });
            }

            return res.json(singleKey);
        }

        const allKeys = await db.apiKeys.getAllKeysForUser(userId);
        return res.json(allKeys);

    } catch (error) {
        console.error("Błąd pobierania kluczy:", error);
        return res.status(500).json({ error: "Nie udało się pobrać kluczy" });
    }
}

export async function handleDeleteKey(req: AuthRequest, res: Response) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: "Brak autoryzacji" });
        }

        const keyId = Number(req.params.keyid);
        if (isNaN(keyId)) {
            return res.status(400).json({ error: "Nieprawidłowe ID klucza" });
        }

        const deleted = await db.apiKeys.deleteKey(keyId,userId);
        if (!deleted) {
            return res.status(404).json({ error: "Nie znaleziono klucza" });
        }

        return res.status(200).json({ ok: true });
    } catch (error) {
        console.error("Błąd usuwania klucza:", error);
        return res.status(500).json({ error: "Nie udało się usunąć klucza" });
    }
}