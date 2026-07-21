import { HTTP_STATUS } from "../constants";
import { AppError } from "./AppError";
import { ErrorCode } from "./ErrorCode";

export class NotFoundError extends AppError {
    constructor(message: string) {
        super(
            HTTP_STATUS.NOT_FOUND,
            ErrorCode.NOT_FOUND,
            message
        );
    }
}