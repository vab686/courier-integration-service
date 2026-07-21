export type PaymentMode = "COD" | "PREPAID";

export interface CustomerDTO {
    name: string;
    phone: string;
    email: string;
}

export interface ShippingAddressDTO {
    address: string;
    city: string;
    state: string;
    pincode: string;
}

export interface PackageDTO {
    weight: number;
    length: number;
    breadth: number;
    height: number;
    description: string;
}

export interface PaymentDTO {
    mode: PaymentMode;
    amount: number;
}

export interface CreateOrderDTO {
    orderId: string;
    courierPartner: string;
    customer: CustomerDTO;
    shippingAddress: ShippingAddressDTO;
    package: PackageDTO;
    payment: PaymentDTO;
}

export interface BulkCreateOrderDTO {
    orders: CreateOrderDTO[];
}