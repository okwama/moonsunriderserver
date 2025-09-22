import { SalesOrder } from './sales-order.entity';
import { Product } from '../../products/entities/product.entity';
export declare class SalesOrderItem {
    id: number;
    sales_order_id: number;
    product_id: number;
    quantity: number;
    unit_price: number;
    tax_amount: number;
    total_price: number;
    tax_type: string;
    net_price: number;
    shipped_quantity: number;
    salesOrder: SalesOrder;
    product: Product;
}
