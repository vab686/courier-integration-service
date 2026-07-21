import axios from "axios";

export interface RetryOptions {
    retries?: number;
    delay?: number;
}

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function shouldRetry(error: unknown): boolean {
    if (!axios.isAxiosError(error)) {
        return false;
    }

    if (!error.response) {
        return true;
    }

    const status = error.response.status;

    return status >= 500 && status < 600;
}

export async function retry<T>(
    operation: () => Promise<T>,
    options: RetryOptions = {}
): Promise<T> {
    const retries = options.retries ?? 3;
    const delay = options.delay ?? 1000;

    let attempt = 0;

    while (true) {
        try {
            return await operation();
        } catch (error) {
            attempt++;

            if (
                attempt > retries ||
                !shouldRetry(error)
            ) {
                throw error;
            }

            await sleep(delay * Math.pow(2, attempt - 1));
        }
    }
}