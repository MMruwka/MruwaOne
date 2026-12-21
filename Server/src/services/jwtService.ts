import jwt, { type SignOptions } from "jsonwebtoken";

class JwtService {
    secret: string;

    constructor() {
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("BRAK KLUCZA: Musisz ustawić JWT_SECRET w pliku .env");
        }

        this.secret = secret;
    }

    generateToken(payload: object, expiresIn: string | number = '30min') {
        return jwt.sign(payload, this.secret, { expiresIn: expiresIn as any });
    }

    verifyToken(token: string) {
        try {
            const verified = jwt.verify(token, this.secret);
            return { decoded: verified, needsRenewal: false }
        } catch (error: any) {

            if (error instanceof jwt.TokenExpiredError) {
                const expiredAt = new Date(error.expiredAt).getTime();
                const now = Date.now();

                const diffInMinutes = (now - expiredAt) / (1000 * 60);

                if (diffInMinutes < 3) {
                    const decoded = jwt.decode(token) as any;

                    const { iat, exp, nbf, ...cleanPayload } = decoded;

                    return { decoded: cleanPayload, needsRenewal: true };
                }
            }
            console.error(error)
            throw new Error("JWT Error");
        }
    }
}

export default JwtService;