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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderResponseDto = exports.OrderItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class OrderItemDto {
}
exports.OrderItemDto = OrderItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order item ID' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Product ID' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "product_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Product name' }),
    __metadata("design:type", String)
], OrderItemDto.prototype, "product_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity ordered' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unit price' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "unit_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total price' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "total_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Shipped quantity' }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "shipped_quantity", void 0);
class OrderResponseDto {
}
exports.OrderResponseDto = OrderResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order ID' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sales order number' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "so_number", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "client_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client name' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "client_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client contact' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "client_contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client address' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "client_address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order date' }),
    __metadata("design:type", Date)
], OrderResponseDto.prototype, "order_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Expected delivery date' }),
    __metadata("design:type", Date)
], OrderResponseDto.prototype, "expected_delivery_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order subtotal' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax amount' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "tax_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "total_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order status' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assigned rider ID' }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "rider_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recipient name' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "recepients_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recipient contact' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "recepients_contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery image path/URL' }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "delivery_image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order items' }),
    __metadata("design:type", Array)
], OrderResponseDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created at timestamp' }),
    __metadata("design:type", Date)
], OrderResponseDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assigned at timestamp' }),
    __metadata("design:type", Date)
], OrderResponseDto.prototype, "assigned_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivered at timestamp' }),
    __metadata("design:type", Date)
], OrderResponseDto.prototype, "delivered_at", void 0);
//# sourceMappingURL=order-response.dto.js.map