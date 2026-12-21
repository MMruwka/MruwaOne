import crypto from "crypto";
import prisma from "./prisma.ts";
import type { keyType } from "../types/types.ts";

class ApiKeysDb {
    public async getAllKeysForUser(userId: number) {
        const keys = await prisma.apikeys.findMany({
            where: { userId },
            select: {
                id: true,
                name: true,
                expiryDate: true,
                type: true,
            }
        });

        // const now = new Date();
        return keys
        // .map(k => ({
        //     ...k,
        //     isValid: k.expiryDate > now // Gotowa flaga dla Twojego UI na froncie
        // }));
    }

    public async getKeyById(userId: number, keyId: number) {
        const key = await prisma.apikeys.findMany({
            where: { userId, id: keyId },
            select:
            {
                id: true,
                name: true,
                expiryDate: true,
                type: true
            }

        })

        return key
    }

    public async saveKey(userId: number, name: string, rawKey: string, expiryDate: Date, id?: number | null) {
        // Hashujemy klucz przed zapisem w MariaDB
        const keyHash = crypto.createHash("sha256").update(rawKey).digest("hex");

        if (id) {
            const res = await prisma.apikeys.updateMany({
                where: { id, userId },
                data: {
                    name,
                    ...(rawKey && { key: keyHash }),
                    expiryDate
                }
            });

            if (res.count === 0) {
                throw new Error("Klucz nie istnieje lub brak uprawnień");
            }
            return res;
        }

        return await prisma.apikeys.create({
            data: {
                userId,
                name,
                key: keyHash,
                expiryDate,
                type: "vsCode"
            }
        });
    }

    public async verifyKey(rawKey: string, type: keyType) {
        const keyHash = crypto.createHash("sha256").update(rawKey).digest("hex");

        const record = await prisma.apikeys.findUnique({
            where: { key: keyHash, type: type },
            select: {
                id: true,
                userId: true,
                expiryDate: true,
                type: true
            }
        });

        if (!record || record.expiryDate < new Date()) {
            return null;
        }

        return record;
    }

    public async deleteKey(keyId: number, userId: number) {
        const res = await prisma.apikeys.deleteMany({
            where: { id: keyId, userId }
        });

        if (res.count === 0) {
            console.log(`keyid: ${keyId} uid: ${userId}`)
            throw new Error("Klucz nie istnieje lub brak uprawnień");
        }

        return res.count > 0;
    }
}

const apiKeysDb = new ApiKeysDb();
export default apiKeysDb;