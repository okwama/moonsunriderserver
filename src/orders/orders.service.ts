import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { SalesOrder } from './entities/sales-order.entity';
import { SalesOrderItem } from './entities/sales-order-item.entity';
import { OrderResponseDto } from './dto/order-response.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(SalesOrder)
    private salesOrderRepository: Repository<SalesOrder>,
    @InjectRepository(SalesOrderItem)
    private salesOrderItemRepository: Repository<SalesOrderItem>,
    private uploadService: UploadService,
  ) {}

  async getAssignedOrders(riderId: number): Promise<OrderResponseDto[]> {
    console.log(`🔍 OrdersService: Getting assigned orders for rider ID: ${riderId}`);
    
    const orders = await this.salesOrderRepository.find({
      where: { 
        rider_id: riderId,
        status: In(['confirmed', 'shipped', 'delivered']) // Include delivered orders for accountability
      },
      relations: ['client', 'items', 'items.product'],
      order: { created_at: 'DESC' },
    });

    console.log(`🔍 OrdersService: Found ${orders.length} orders for rider ${riderId}`);
    orders.forEach((order, index) => {
      console.log(`🔍 OrdersService: Order ${index + 1} - ID: ${order.id}, Status: "${order.status}", SO Number: ${order.so_number}, Rider ID: ${order.rider_id}`);
    });

    const response = orders.map(order => this.mapToResponseDto(order));
    console.log(`🔍 OrdersService: Returning ${response.length} orders`);
    
    return response;
  }

  async getOrderById(orderId: number, riderId: number): Promise<OrderResponseDto> {
    const order = await this.salesOrderRepository.findOne({
      where: { 
        id: orderId,
        rider_id: riderId 
      },
      relations: ['client', 'items', 'items.product'],
    });

    if (!order) {
      throw new NotFoundException('Order not found or not assigned to this rider');
    }

    return this.mapToResponseDto(order);
  }

  async updateOrderStatus(
    orderId: number, 
    riderId: number, 
    updateDto: UpdateOrderStatusDto
  ): Promise<OrderResponseDto> {
    const order = await this.salesOrderRepository.findOne({
      where: { 
        id: orderId,
        rider_id: riderId 
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found or not assigned to this rider');
    }

    // Validate status transition
    this.validateStatusTransition(order.status, updateDto.status);

    const updateData: any = {
      status: updateDto.status,
    };

    // Set delivered_at when status is delivered
    if (updateDto.status === 'delivered') {
      updateData.delivered_at = new Date();
    }

    // Update recipient info if provided
    if (updateDto.recepients_name) {
      updateData.recepients_name = updateDto.recepients_name;
    }
    if (updateDto.recepients_contact) {
      updateData.recepients_contact = updateDto.recepients_contact;
    }
    if (updateDto.received_by) {
      updateData.received_by = updateDto.received_by;
    }

    await this.salesOrderRepository.update(orderId, updateData);

    // Return updated order
    return this.getOrderById(orderId, riderId);
  }

  async startDelivery(orderId: number, riderId: number): Promise<OrderResponseDto> {
    const order = await this.salesOrderRepository.findOne({
      where: { 
        id: orderId,
        rider_id: riderId 
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found or not assigned to this rider');
    }

    if (order.status !== 'confirmed') {
      throw new BadRequestException('Order must be confirmed before starting delivery');
    }

    await this.salesOrderRepository.update(orderId, {
      status: 'shipped',
      assigned_at: new Date(),
    });

    return this.getOrderById(orderId, riderId);
  }

  async completeDelivery(
    orderId: number, 
    riderId: number, 
    deliveryData: {
      delivery_image?: string;
      notes?: string;
      received_by?: number;
      recepients_name?: string;
      recepients_contact?: string;
    },
    deliveryImage?: Express.Multer.File
  ): Promise<OrderResponseDto> {
    const order = await this.salesOrderRepository.findOne({
      where: { 
        id: orderId,
        rider_id: riderId 
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found or not assigned to this rider');
    }

    if (order.status !== 'shipped') {
      throw new BadRequestException('Order must be shipped before completing delivery');
    }

    const updateData: any = {
      status: 'delivered',
      delivered_at: new Date(),
    };

    // Handle image upload if provided
    if (deliveryImage) {
      try {
        const uploadResult = await this.uploadService.uploadDeliveryImage(deliveryImage, orderId);
        updateData.delivery_image = uploadResult.url;
      } catch (error) {
        throw new BadRequestException(`Failed to upload delivery image: ${error.message}`);
      }
    } else if (deliveryData.delivery_image) {
      // Fallback to provided URL (for backward compatibility)
      updateData.delivery_image = deliveryData.delivery_image;
    }
    if (deliveryData.notes) {
      updateData.notes = deliveryData.notes;
    }
    if (deliveryData.received_by) {
      updateData.received_by = deliveryData.received_by;
    }
    if (deliveryData.recepients_name) {
      updateData.recepients_name = deliveryData.recepients_name;
    }
    if (deliveryData.recepients_contact) {
      updateData.recepients_contact = deliveryData.recepients_contact;
    }

    await this.salesOrderRepository.update(orderId, updateData);

    return this.getOrderById(orderId, riderId);
  }

  async getDeliveryHistory(riderId: number): Promise<OrderResponseDto[]> {
    const orders = await this.salesOrderRepository.find({
      where: { 
        rider_id: riderId,
        status: 'delivered'
      },
      relations: ['client', 'items', 'items.product'],
      order: { delivered_at: 'DESC' },
    });

    return orders.map(order => this.mapToResponseDto(order));
  }

  private validateStatusTransition(currentStatus: string, newStatus: string): void {
    const validTransitions = {
      'draft': ['confirmed'],
      'confirmed': ['shipped', 'cancelled'],
      'shipped': ['delivered', 'cancelled'],
      'delivered': [], // No further transitions
      'cancelled': [], // No further transitions
      'in payment': ['paid'],
      'paid': [], // No further transitions
    };

    if (!validTransitions[currentStatus]?.includes(newStatus)) {
      throw new BadRequestException(
        `Invalid status transition from '${currentStatus}' to '${newStatus}'`
      );
    }
  }

  private mapToResponseDto(order: SalesOrder): OrderResponseDto {
    return {
      id: order.id,
      so_number: order.so_number,
      client_id: order.client_id,
      client_name: order.client?.name || '',
      client_contact: order.client?.contact || '',
      client_address: order.client?.address || '',
      order_date: order.order_date,
      expected_delivery_date: order.expected_delivery_date,
      subtotal: order.subtotal,
      tax_amount: order.tax_amount,
      total_amount: order.total_amount,
      status: order.status,
      rider_id: order.rider_id,
      recepients_name: order.recepients_name,
      recepients_contact: order.recepients_contact,
      delivery_image: order.delivery_image,
      items: order.items?.map(item => ({
        id: item.id,
        product_id: item.product_id,
        product_name: item.product?.name || '',
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.total_price,
        shipped_quantity: item.shipped_quantity,
      })) || [],
      created_at: order.created_at,
      assigned_at: order.assigned_at,
      delivered_at: order.delivered_at,
    };
  }
}
