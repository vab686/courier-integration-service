import {
    CourierCancelResponse,
    CourierCreateOrderResponse,
    CourierTrackingResponse
} from "../interfaces/courier.interface";

export abstract class CourierAdapter {
    abstract authenticate(): Promise<void>;

    abstract createOrder(
        payload: unknown
    ): Promise<CourierCreateOrderResponse>;

    abstract trackOrder(
        awbNumber: string
    ): Promise<CourierTrackingResponse>;

    abstract cancelOrder(
        awbNumber: string
    ): Promise<CourierCancelResponse>;
}