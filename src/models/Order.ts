import { Schema, model } from "mongoose";
import { IOrder, ShipmentStatus } from "../interfaces/order.interface";

const orderSchema = new Schema<IOrder>(
    {
        orderId: {
            type: String,
            required: true,
            unique: true,
            index: true,
            trim: true,
            immutable: true
        },
        courierPartner: {
            type: String,
            required: true,
            trim: true
        },
        courierOrderId: {
            type: String,
            default: null,
            index: true
        },
        awbNumber: {
            type: String,
            default: null,
            index: true
        },
        status: {
            type: String,
            enum: Object.values(ShipmentStatus),
            default: ShipmentStatus.CREATED,
            index: true
        },
        requestPayload: {
            type: Schema.Types.Mixed,
            required: true
        },
        responsePayload: {
            type: Schema.Types.Mixed,
            default: {}
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default model<IOrder>("Order", orderSchema);