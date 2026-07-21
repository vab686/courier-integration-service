import { Schema, model } from "mongoose";
import { ITrackingHistory } from "../interfaces/trackingHistory.interface";
import { ShipmentStatus } from "../interfaces/order.interface";

const trackingHistorySchema = new Schema<ITrackingHistory>(
    {
        orderId: {
            type: String,
            required: true,
            index: true,
            immutable: true
        },
        status: {
            type: String,
            enum: Object.values(ShipmentStatus),
            required: true
        },
        courierPayload: {
            type: Schema.Types.Mixed,
            default: {}
        },
        timestamp: {
            type: Date,
            default: Date.now,
            immutable: true
        }
    },
    {
        versionKey: false
    }
);

trackingHistorySchema.index({
    orderId: 1,
    timestamp: -1
});

export default model<ITrackingHistory>(
    "TrackingHistory",
    trackingHistorySchema
);