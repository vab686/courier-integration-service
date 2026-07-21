import { CourierAdapter } from "./CourierAdapter";
import {
    CourierCancelResponse,
    CourierCreateOrderResponse,
    CourierTrackingResponse
} from "../interfaces/courier.interface";

export class MockCourierAdapter
    extends CourierAdapter {

    async authenticate(): Promise<void> { }

    async createOrder(): Promise<CourierCreateOrderResponse> {
        return {
            courierOrderId: "MOCK_ORDER_001",
            awbNumber: "MOCK_AWB_123456",
            status: "CREATED",
            rawResponse: {}
        };
    }

    async trackOrder(): Promise<CourierTrackingResponse> {
        return {
            status: "IN_TRANSIT",
            rawResponse: {}
        };
    }

    async cancelOrder(): Promise<CourierCancelResponse> {
        return {
            success: true,
            rawResponse: {}
        };
    }
}