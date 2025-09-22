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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const platform_express_1 = require("@nestjs/platform-express");
const orders_service_1 = require("./orders.service");
const order_response_dto_1 = require("./dto/order-response.dto");
const update_order_status_dto_1 = require("./dto/update-order-status.dto");
const complete_delivery_dto_1 = require("./dto/complete-delivery.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let OrdersController = class OrdersController {
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async getAssignedOrders(req) {
        return this.ordersService.getAssignedOrders(req.user.sub);
    }
    async getOrderById(id, req) {
        return this.ordersService.getOrderById(id, req.user.sub);
    }
    async updateOrderStatus(id, updateDto, req) {
        return this.ordersService.updateOrderStatus(id, req.user.sub, updateDto);
    }
    async startDelivery(id, req) {
        return this.ordersService.startDelivery(id, req.user.sub);
    }
    async completeDelivery(id, deliveryData, deliveryImage, req) {
        return this.ordersService.completeDelivery(id, req.user.sub, deliveryData, deliveryImage);
    }
    async getDeliveryHistory(req) {
        return this.ordersService.getDeliveryHistory(req.user.sub);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Get)('assigned'),
    (0, swagger_1.ApiOperation)({ summary: 'Get assigned orders for rider' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Assigned orders retrieved successfully', type: [order_response_dto_1.OrderResponseDto] }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getAssignedOrders", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get order by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order retrieved successfully', type: order_response_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getOrderById", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    (0, swagger_1.ApiOperation)({ summary: 'Update order status' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order status updated successfully', type: order_response_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid status transition' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_order_status_dto_1.UpdateOrderStatusDto, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "updateOrderStatus", null);
__decorate([
    (0, common_1.Post)(':id/start-delivery'),
    (0, swagger_1.ApiOperation)({ summary: 'Start delivery for an order' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Delivery started successfully', type: order_response_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Order must be confirmed before starting delivery' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "startDelivery", null);
__decorate([
    (0, common_1.Post)(':id/complete-delivery'),
    (0, swagger_1.ApiOperation)({ summary: 'Complete delivery for an order with optional image' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Delivery completed successfully', type: order_response_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Order must be shipped before completing delivery' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('delivery_image', {
        limits: {
            fileSize: 5 * 1024 * 1024,
        },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, complete_delivery_dto_1.CompleteDeliveryDto, Object, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "completeDelivery", null);
__decorate([
    (0, common_1.Get)('delivery-history'),
    (0, swagger_1.ApiOperation)({ summary: 'Get delivery history for rider' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Delivery history retrieved successfully', type: [order_response_dto_1.OrderResponseDto] }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getDeliveryHistory", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('Orders'),
    (0, common_1.Controller)('orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map