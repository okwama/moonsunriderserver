import { OrdersService } from './orders.service';
import { OrderResponseDto } from './dto/order-response.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { CompleteDeliveryDto } from './dto/complete-delivery.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    getAssignedOrders(req: any): Promise<OrderResponseDto[]>;
    getOrderById(id: number, req: any): Promise<OrderResponseDto>;
    updateOrderStatus(id: number, updateDto: UpdateOrderStatusDto, req: any): Promise<OrderResponseDto>;
    startDelivery(id: number, req: any): Promise<OrderResponseDto>;
    completeDelivery(id: number, deliveryData: CompleteDeliveryDto, deliveryImage?: Express.Multer.File, req?: any): Promise<OrderResponseDto>;
    getDeliveryHistory(req: any): Promise<OrderResponseDto[]>;
}
