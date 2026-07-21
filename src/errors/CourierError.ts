import { HTTP_STATUS } from "../constants";
import { AppError } from "./AppError";
import { ErrorCode } from "./ErrorCode";

export class CourierError extends AppError {
    constructor(message: string) {
        super(
            HTTP_STATUS.BAD_GATEWAY,
            ErrorCode.COURIER_ERROR,
            message
        );
    }
}