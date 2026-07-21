import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants";
import { OrderService } from "../services/OrderService";

export class OrderController {
    constructor(
        private readonly orderService = new OrderService()
    ) { }

    async createOrder(
        req: Request,
        res: Response
    ): Promise<void> {
        const order = await this.orderService.createOrder(
            req.body
        );

        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            message: "Order created successfully.",
            data: order
        });
    }

    async createBulkOrders(
        req: Request,
        res: Response
    ): Promise<void> {
        const result =
            await this.orderService.createBulkOrders(
                req.body.orders
            );

        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            message: "Bulk order processing completed.",
            data: result
        });
    }

    async trackOrder(
        req: Request,
        res: Response
    ): Promise<void> {
        const order =
            await this.orderService.trackOrder(
                req.params.orderId
            );

        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: order
        });
    }

    async cancelOrder(
        req: Request,
        res: Response
    ): Promise<void> {
        const order =
            await this.orderService.cancelOrder(
                req.params.orderId
            );

        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: "Order cancelled successfully.",
            data: order
        });
    }

    async getOrder(
        req: Request,
        res: Response
    ): Promise<void> {
        const order =
            await this.orderService.getOrder(
                req.params.orderId
            );

        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: order
        });
    }

    async getTrackingHistory(
        req: Request,
        res: Response
    ): Promise<void> {
        const history =
            await this.orderService.getTrackingHistory(
                req.params.orderId
            );

        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: history
        });
    }
}