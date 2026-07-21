import { Document } from "mongoose";

export enum ShipmentStatus {
    CREATED = "CREATED",
    PICKED_UP = "PICKED_UP",
    IN_TRANSIT = "IN_TRANSIT",
    OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
    DELIVERED = "DELIVERED",
    CANCELLED = "CANCELLED",
    FAILED = "FAILED"
}

export interface IOrder extends Document {
    orderId: string;
    courierPartner: string;
    courierOrderId?: string;
    awbNumber?: string;
    status: ShipmentStatus;
    requestPayload: Record<string, unknown>;
    responsePayload: Record<string, unknown>;
    createdAt: Date;
    updatedAt: Date;
}