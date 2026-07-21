class TokenCache {
    private token: string | null = null;
    private expiresAt = 0;

    getToken(): string | null {
        if (!this.token) {
            return null;
        }

        if (Date.now() >= this.expiresAt) {
            this.clear();
            return null;
        }

        return this.token;
    }

    setToken(token: string, expiresInSeconds: number): void {
        this.token = token;

        // Refresh token 30 seconds before actual expiry
        this.expiresAt =
            Date.now() + (expiresInSeconds - 30) * 1000;
    }

    clear(): void {
        this.token = null;
        this.expiresAt = 0;
    }
}

export default new TokenCache();