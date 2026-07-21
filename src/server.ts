import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { registerAdapters } from "./bootstrap/registerAdapters";
import { Logger } from "./utils/logger";

async function startServer(): Promise<void> {
    try {
        await connectDB();

        registerAdapters();

        app.listen(env.PORT, () => {
            Logger.info(
                `Server started on port ${env.PORT}`
            );
        });
    } catch (error) {
        Logger.error(
            "Failed to start application.",
            error
        );

        process.exit(1);
    }
}

void startServer();