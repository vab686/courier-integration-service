import { ErrorCode } from "./ErrorCode";

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly errorCode: ErrorCode;

    constructor(
        statusCode: number,
        errorCode: ErrorCode,
        message: string
    ) {
        super(message);

        this.statusCode = statusCode;
        this.errorCode = errorCode;

        Object.setPrototypeOf(this, new.target.prototype);

        Error.captureStackTrace(this);
    }
}