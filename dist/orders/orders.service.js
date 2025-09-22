"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sales_order_entity_1 = require("./entities/sales-order.entity");
const sales_order_item_entity_1 = require("./entities/sales-order-item.entity");
const upload_service_1 = require("../upload/upload.service");
let OrdersService = class OrdersService {
    constructor(salesOrderRepository, salesOrderItemRepository, uploadService) {
        this.salesOrderRepository = salesOrderRepository;
        this.salesOrderItemRepository = salesOrderItemRepository;
        this.uploadService = uploadService;
    }
    async getAssignedOrders(riderId) {
        console.log(`🔍 OrdersService: Getting assigned orders for rider ID: ${riderId}`);
        const orders = await this.salesOrderRepository.find({
            where: {
                rider_id: riderId,
                status: (0, typeorm_2.In)(['confirmed', 'shipped', 'delivered'])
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
    async getOrderById(orderId, riderId) {
        const order = await this.salesOrderRepository.findOne({
            where: {
                id: orderId,
                rider_id: riderId
            },
            relations: ['client', 'items', 'items.product'],
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found or not assigned to this rider');
        }
        return this.mapToResponseDto(order);
    }
    async updateOrderStatus(orderId, riderId, updateDto) {
        const order = await this.salesOrderRepository.findOne({
            where: {
                id: orderId,
                rider_id: riderId
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found or not assigned to this rider');
        }
        this.validateStatusTransition(order.status, updateDto.status);
        const updateData = {
            status: updateDto.status,
        };
        if (updateDto.status === 'delivered') {
            updateData.delivered_at = new Date();
        }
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
        return this.getOrderById(orderId, riderId);
    }
    async startDelivery(orderId, riderId) {
        const order = await this.salesOrderRepository.findOne({
            where: {
                id: orderId,
                rider_id: riderId
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found or not assigned to this rider');
        }
        if (order.status !== 'confirmed') {
            throw new common_1.BadRequestException('Order must be confirmed before starting delivery');
        }
        await this.salesOrderRepository.update(orderId, {
            status: 'shipped',
            assigned_at: new Date(),
        });
        return this.getOrderById(orderId, riderId);
    }
    async completeDelivery(orderId, riderId, deliveryData, deliveryImage) {
        const order = await this.salesOrderRepository.findOne({
            where: {
                id: orderId,
                rider_id: riderId
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found or not assigned to this rider');
        }
        if (order.status !== 'shipped') {
            throw new common_1.BadRequestException('Order must be shipped before completing delivery');
        }
        const updateData = {
            status: 'delivered',
            delivered_at: new Date(),
        };
        if (deliveryImage) {
            try {
                const uploadResult = await this.uploadService.uploadDeliveryImage(deliveryImage, orderId);
                updateData.delivery_image = uploadResult.url;
            }
            catch (error) {
                throw new common_1.BadRequestException(`Failed to upload delivery image: ${error.message}`);
            }
        }
        else if (deliveryData.delivery_image) {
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
    async getDeliveryHistory(riderId) {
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
    validateStatusTransition(currentStatus, newStatus) {
        const validTransitions = {
            'draft': ['confirmed'],
            'confirmed': ['shipped', 'cancelled'],
            'shipped': ['delivered', 'cancelled'],
            'delivered': [],
            'cancelled': [],
            'in payment': ['paid'],
            'paid': [],
        };
        if (!validTransitions[currentStatus]?.includes(newStatus)) {
            throw new common_1.BadRequestException(`Invalid status transition from '${currentStatus}' to '${newStatus}'`);
        }
    }
    mapToResponseDto(order) {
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
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sales_order_entity_1.SalesOrder)),
    __param(1, (0, typeorm_1.InjectRepository)(sales_order_item_entity_1.SalesOrderItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        upload_service_1.UploadService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map