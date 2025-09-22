export declare class OrderItemDto {
    id: number;
    product_id: number;
    product_name: string;
    quantity: number;
    unit_price: number;
    total_price: number;
    shipped_quantity: number;
}
export declare class OrderResponseDto {
    id: number;
    so_number: string;
    client_id: number;
    client_name: string;
    client_contact: string;
    client_address: string;
    order_date: Date;
    expected_delivery_date: Date;
    subtotal: number;
    tax_amount: number;
    total_amount: number;
    status: string;
    rider_id: number;
    recepients_name: string;
    recepients_contact: string;
    delivery_image: string;
    items: OrderItemDto[];
    created_at: Date;
    assigned_at: Date;
    delivered_at: Date;
}
