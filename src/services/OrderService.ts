import Order from "../models/Order";
import TrackingHistory from "../models/TrackingHistory";
import { CreateOrderDTO } from "../dto/order.dto";
import { CourierFactory } from "../adapters/CourierFactory";
import { ShipmentStatus } from "../interfaces/order.interface";
import { NotFoundError } from "../errors/NotFoundError";
import { ValidationError } from "../errors/ValidationError";

export class OrderService {
    async createOrder(dto: CreateOrderDTO) {
        const existingOrder = await Order.findOne({
            orderId: dto.orderId
        });

        if (existingOrder) {
            throw new ValidationError(
                `Order ${dto.orderId} already exists.`
            );
        }

        const courier =
            CourierFactory.getCourier(dto.courierPartner);

        const courierResponse =
            await courier.createOrder(dto);

        const order = await Order.create({
            orderId: dto.orderId,
            courierPartner: dto.courierPartner,
            courierOrderId:
                courierResponse.courierOrderId,
            awbNumber:
                courierResponse.awbNumber,
            status:
                courierResponse.status ??
                ShipmentStatus.CREATED,
            requestPayload: dto,
            responsePayload:
                courierResponse.rawResponse
        });

        await TrackingHistory.create({
            orderId: dto.orderId,
            status: order.status,
            courierPayload:
                courierResponse.rawResponse
        });

        return order;
    }

    async createBulkOrders(
        orders: CreateOrderDTO[]
    ) {
        const results = [];

        for (const order of orders) {
            try {
                const created =
                    await this.createOrder(order);

                results.push({
                    success: true,
                    orderId: order.orderId,
                    data: created
                });
            } catch (error) {
                results.push({
                    success: false,
                    orderId: order.orderId,
                    error:
                        error instanceof Error
                            ? error.message
                            : "Unknown error"
                });
            }
        }

        return results;
    }

    async trackOrder(
        orderId: string
    ) {
        const order =
            await Order.findOne({
                orderId
            });

        if (!order) {
            throw new NotFoundError(
                "Order not found."
            );
        }

        if (!order.awbNumber) {
            throw new ValidationError(
                "AWB number not available."
            );
        }

        const courier =
            CourierFactory.getCourier(
                order.courierPartner
            );

        const tracking =
            await courier.trackOrder(
                order.awbNumber
            );

        order.status =
            tracking.status as ShipmentStatus;

        order.responsePayload =
            tracking.rawResponse;

        await order.save();

        await TrackingHistory.create({
            orderId,
            status:
                tracking.status as ShipmentStatus,
            courierPayload:
                tracking.rawResponse
        });

        return order;
    }

    async cancelOrder(
        orderId: string
    ) {
        const order =
            await Order.findOne({
                orderId
            });

        if (!order) {
            throw new NotFoundError(
                "Order not found."
            );
        }

        if (!order.awbNumber) {
            throw new ValidationError(
                "AWB number not available."
            );
        }

        const courier =
            CourierFactory.getCourier(
                order.courierPartner
            );

        await courier.cancelOrder(
            order.awbNumber
        );

        order.status =
            ShipmentStatus.CANCELLED;

        await order.save();

        await TrackingHistory.create({
            orderId,
            status:
                ShipmentStatus.CANCELLED,
            courierPayload: {}
        });

        return order;
    }

    async getOrder(
        orderId: string
    ) {
        const order =
            await Order.findOne({
                orderId
            }).lean();

        if (!order) {
            throw new NotFoundError(
                "Order not found."
            );
        }

        return order;
    }

    async getTrackingHistory(
        orderId: string
    ) {
        const order =
            await Order.exists({
                orderId
            });

        if (!order) {
            throw new NotFoundError(
                "Order not found."
            );
        }

        return TrackingHistory.find({
            orderId
        })
            .sort({
                timestamp: -1
            })
            .lean();
    }
}