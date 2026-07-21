import { Document } from "mongoose";
import { ShipmentStatus } from "./order.interface";

export interface ITrackingHistory extends Document {
    orderId: string;
    status: ShipmentStatus;
    courierPayload: Record<string, unknown>;
    timestamp: Date;
}