import { NextFunction, Request, Response } from "express";
import { ValidationError } from "../errors/ValidationError";

function validateSingleOrder(order: any): void {
    if (!order.orderId?.trim()) {
        throw new ValidationError("orderId is required.");
    }

    if (!order.courierPartner?.trim()) {
        throw new ValidationError("courierPartner is required.");
    }

    if (!order.customer) {
        throw new ValidationError("customer is required.");
    }

    if (!order.customer.name?.trim()) {
        throw new ValidationError("customer.name is required.");
    }

    if (!order.customer.phone?.trim()) {
        throw new ValidationError("customer.phone is required.");
    }

    if (!order.customer.email?.trim()) {
        throw new ValidationError("customer.email is required.");
    }

    if (!order.shippingAddress) {
        throw new ValidationError("shippingAddress is required.");
    }

    if (!order.shippingAddress.address?.trim()) {
        throw new ValidationError("shippingAddress.address is required.");
    }

    if (!order.shippingAddress.city?.trim()) {
        throw new ValidationError("shippingAddress.city is required.");
    }

    if (!order.shippingAddress.state?.trim()) {
        throw new ValidationError("shippingAddress.state is required.");
    }

    if (!order.shippingAddress.pincode?.trim()) {
        throw new ValidationError("shippingAddress.pincode is required.");
    }

    if (!order.package) {
        throw new ValidationError("package is required.");
    }

    if (order.package.weight <= 0) {
        throw new ValidationError("package.weight must be greater than 0.");
    }

    if (order.package.length <= 0) {
        throw new ValidationError("package.length must be greater than 0.");
    }

    if (order.package.breadth <= 0) {
        throw new ValidationError("package.breadth must be greater than 0.");
    }

    if (order.package.height <= 0) {
        throw new ValidationError("package.height must be greater than 0.");
    }

    if (!order.package.description?.trim()) {
        throw new ValidationError("package.description is required.");
    }

    if (!order.payment) {
        throw new ValidationError("payment is required.");
    }

    if (
        order.payment.mode !== "COD" &&
        order.payment.mode !== "PREPAID"
    ) {
        throw new ValidationError(
            "payment.mode must be COD or PREPAID."
        );
    }

    if (order.payment.amount < 0) {
        throw new ValidationError(
            "payment.amount cannot be negative."
        );
    }
}

export function validateCreateOrder(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    validateSingleOrder(req.body);
    next();
}

export function validateBulkOrders(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (!Array.isArray(req.body.orders)) {
        throw new ValidationError("orders must be an array.");
    }

    if (req.body.orders.length === 0) {
        throw new ValidationError(
            "orders array cannot be empty."
        );
    }

    for (const order of req.body.orders) {
        validateSingleOrder(order);
    }

    next();
}