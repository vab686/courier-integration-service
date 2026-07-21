export interface CourierCreateOrderResponse {
    courierOrderId: string;
    awbNumber: string;
    status: string;
    rawResponse: Record<string, unknown>;
}

export interface CourierTrackingResponse {
    status: string;
    rawResponse: Record<string, unknown>;
}

export interface CourierCancelResponse {
    success: boolean;
    rawResponse: Record<string, unknown>;
}

export interface ICourierAdapter {
    authenticate(): Promise<void>;

    createOrder(
        payload: unknown
    ): Promise<CourierCreateOrderResponse>;

    trackOrder(
        awbNumber: string
    ): Promise<CourierTrackingResponse>;

    cancelOrder(
        awbNumber: string
    ): Promise<CourierCancelResponse>;
}