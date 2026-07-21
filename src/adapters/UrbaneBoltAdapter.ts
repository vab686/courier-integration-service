import axios, {
    AxiosInstance
} from "axios";

import { env } from "../config/env";
import tokenCache from "../cache/tokenCache";
import { retry } from "../utils/retry";
import { CourierAdapter } from "./CourierAdapter";
import { CourierError } from "../errors/CourierError";
import {
    CourierCancelResponse,
    CourierCreateOrderResponse,
    CourierTrackingResponse
} from "../interfaces/courier.interface";

import { CreateOrderDTO } from "../dto/order.dto";

export class UrbaneBoltAdapter
    extends CourierAdapter {

    private client: AxiosInstance;

    constructor() {

        super();

        this.client = axios.create({

            baseURL:
                env.URBANEBOLT_BASE_URL,

            timeout:
                env.REQUEST_TIMEOUT

        });

        this.initializeInterceptors();

    }

    private initializeInterceptors(): void {

        this.client.interceptors.request.use(
            async config => {

                await this.authenticate();

                const token =
                    tokenCache.getToken();

                config.headers.Authorization =
                    `Bearer ${token}`;

                return config;

            }
        );

    }

    async authenticate(): Promise<void> {

        const cached =
            tokenCache.getToken();

        if (cached) {
            return;
        }

        const response =
            await retry(() =>
                axios.post(
                    "/api/v1/auth/getToken/",
                    {
                        username:
                            env.URBANEBOLT_USERNAME,

                        password:
                            env.URBANEBOLT_PASSWORD
                    },
                    {
                        baseURL:
                            env.URBANEBOLT_BASE_URL
                    }
                )
            );

        const token =
            response.data.token;

        const expiresIn =
            response.data.expiresIn ??
            3600;

        tokenCache.setToken(
            token,
            expiresIn
        );

    }

    async createOrder(
        payload: unknown
    ): Promise<CourierCreateOrderResponse> {

        const dto =
            payload as CreateOrderDTO;

        const manifest = [
            {
                customerCode: env.URBANEBOLT_USERNAME,
                orderNumber: dto.orderId,
                declaredValue: dto.payment.amount,
                collectableValue:
                    dto.payment.mode === "COD"
                        ? dto.payment.amount
                        : 0,
                payMode: dto.payment.mode,
                itemDescription:
                    dto.package.description,
                consName:
                    dto.customer.name,
                consMobile:
                    dto.customer.phone,
                consEmail:
                    dto.customer.email,
                consAddress:
                    dto.shippingAddress.address,
                consCity:
                    dto.shippingAddress.city,
                consState:
                    dto.shippingAddress.state,
                consPincode:
                    dto.shippingAddress.pincode,
                weight:
                    dto.package.weight,
                length:
                    dto.package.length,
                breadth:
                    dto.package.breadth,
                height:
                    dto.package.height,
                serviceType: "SDD"
            }
        ];

        const response =
            await retry(() =>
                this.client.post(
                    "/api/v1/services/manifest/",
                    manifest
                )
            );

        return {

            courierOrderId:
                response.data.orderId,

            awbNumber:
                response.data.awb,

            status:
                response.data.status,

            rawResponse:
                response.data

        };

    }

    async trackOrder(
        awbNumber: string
    ): Promise<CourierTrackingResponse> {

        const response =
            await retry(() =>
                this.client.get(
                    "/api/v1/services/tracking-pub/",
                    {
                        params: {
                            awb: awbNumber
                        }
                    }
                )
            );

        return {
            status:
                response.data.status,
            rawResponse:
                response.data
        };

    }

    async cancelOrder(
        awbNumber: string
    ): Promise<CourierCancelResponse> {

        const response =
            await retry(() =>
                this.client.post(
                    "/api/v1/services/cancel/",
                    {
                        awbs: awbNumber
                    }
                )
            );

        return {
            success: true,
            rawResponse: response.data
        };

    }
}