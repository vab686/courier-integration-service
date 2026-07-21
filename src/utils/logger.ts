export class Logger {
    static info(message: string, data?: unknown): void {
        console.log(
            JSON.stringify({
                level: "INFO",
                timestamp: new Date().toISOString(),
                message,
                data
            })
        );
    }

    static warn(message: string, data?: unknown): void {
        console.warn(
            JSON.stringify({
                level: "WARN",
                timestamp: new Date().toISOString(),
                message,
                data
            })
        );
    }

    static error(message: string, data?: unknown): void {
        console.error(
            JSON.stringify({
                level: "ERROR",
                timestamp: new Date().toISOString(),
                message,
                data
            })
        );
    }
}