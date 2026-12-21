import { OAuth2Client } from 'google-auth-library';


class GoogleOAuthService {
    client: OAuth2Client
    clientId: string;

    constructor() {
        const clientId = process.env.GOOGLE_CLIENT_ID;

        if (!clientId) {
            throw new Error("BRAK KLUCZA: Musisz ustawić GOOGLE_CLIENT_ID w pliku .env");
        }

        this.clientId = clientId;
        this.client = new OAuth2Client(this.clientId);
    }

    async verifyGoogleToken(token: string) {
        try {
            if (!this.client) {
                throw new Error("no googleOAth client");
            }
            const ticket = await this.client.verifyIdToken({
                idToken: token,
                audience: this.clientId,
            });

            const payload = ticket.getPayload();

            if (!payload) {
                throw new Error("Google zwróciło pusty payload");
            }

            return {
                email: payload.email!,
                sub: payload.sub
            };

        } catch (error) {
            console.error("Błąd weryfikacji tokenu Google:", error);
            throw new Error("Nieprawidłowy token autoryzacyjny");
        }
    }
}

export default GoogleOAuthService