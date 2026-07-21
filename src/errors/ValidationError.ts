import { HTTP_STATUS } from "../constants";
import { AppError } from "./AppError";
import { ErrorCode } from "./ErrorCode";

export class ValidationError extends AppError {
    constructor(message: string) {
        super(
            HTTP_STATUS.BAD_REQUEST,
            ErrorCode.VALIDATION_ERROR,
            message
        );
    }
}