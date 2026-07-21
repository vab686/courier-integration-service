import { NextFunction, Request, Response } from "express";
import { HTTP_STATUS } from "../constants";
import { AppError } from "../errors/AppError";
import { ErrorCode } from "../errors/ErrorCode";
import { Logger } from "../utils/logger";

export function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    Logger.error(err.message, {
        path: req.originalUrl,
        method: req.method,
        stack: err.stack
    });

    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            error: {
                code: err.errorCode,
                message: err.message
            }
        });

        return;
    }

    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        error: {
            code: ErrorCode.INTERNAL_SERVER_ERROR,
            message: "Internal server error."
        }
    });
}