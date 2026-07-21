import dotenv from "dotenv";

dotenv.config();

function getEnv(key: string, defaultValue?: string): string {
    const value = process.env[key] || defaultValue;

    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return value;
}

export const env = {
    PORT: Number(getEnv("PORT", "5000")),

    MONGO_URI: getEnv("MONGO_URI"),

    JWT_SECRET: getEnv("JWT_SECRET"),

    URBANEBOLT_BASE_URL: getEnv("URBANEBOLT_BASE_URL"),

    URBANEBOLT_USERNAME: getEnv("URBANEBOLT_USERNAME"),

    URBANEBOLT_PASSWORD: getEnv("URBANEBOLT_PASSWORD"),

    REQUEST_TIMEOUT: Number(
        getEnv("REQUEST_TIMEOUT", "10000")
    ),

    RETRY_COUNT: Number(
        getEnv("RETRY_COUNT", "3")
    )
};