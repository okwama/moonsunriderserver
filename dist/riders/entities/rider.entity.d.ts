import { SalesOrder } from '../../orders/entities/sales-order.entity';
export declare class Rider {
    id: number;
    name: string;
    contact: string;
    id_number: string;
    company_id: number;
    company: string;
    status: number;
    password: string;
    device_id: string;
    device_name: string;
    device_status: string;
    token: string;
    orders: SalesOrder[];
}
