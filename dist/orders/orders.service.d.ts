import { Repository } from 'typeorm';
import { SalesOrder } from './entities/sales-order.entity';
import { SalesOrderItem } from './entities/sales-order-item.entity';
import { OrderResponseDto } from './dto/order-response.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { UploadService } from '../upload/upload.service';
export declare class OrdersService {
    private salesOrderRepository;
    private salesOrderItemRepository;
    private uploadService;
    constructor(salesOrderRepository: Repository<SalesOrder>, salesOrderItemRepository: Repository<SalesOrderItem>, uploadService: UploadService);
    getAssignedOrders(riderId: number): Promise<OrderResponseDto[]>;
    getOrderById(orderId: number, riderId: number): Promise<OrderResponseDto>;
    updateOrderStatus(orderId: number, riderId: number, updateDto: UpdateOrderStatusDto): Promise<OrderResponseDto>;
    startDelivery(orderId: number, riderId: number): Promise<OrderResponseDto>;
    completeDelivery(orderId: number, riderId: number, deliveryData: {
        delivery_image?: string;
        notes?: string;
        received_by?: number;
        recepients_name?: string;
        recepients_contact?: string;
    }, deliveryImage?: Express.Multer.File): Promise<OrderResponseDto>;
    getDeliveryHistory(riderId: number): Promise<OrderResponseDto[]>;
    private validateStatusTransition;
    private mapToResponseDto;
}
