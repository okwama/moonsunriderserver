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
exports.SalesOrder = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const rider_entity_1 = require("../../riders/entities/rider.entity");
const client_entity_1 = require("../../clients/entities/client.entity");
const sales_order_item_entity_1 = require("./sales-order-item.entity");
let SalesOrder = class SalesOrder {
};
exports.SalesOrder = SalesOrder;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SalesOrder.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sales order number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, unique: true }),
    __metadata("design:type", String)
], SalesOrder.prototype, "so_number", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SalesOrder.prototype, "client_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "order_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Expected delivery date' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "expected_delivery_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order subtotal' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, default: 0.00 }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax amount' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, default: 0.00 }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "tax_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, default: 0.00 }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "total_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Net price' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 11, scale: 2 }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "net_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SalesOrder.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created by user ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "created_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sales representative ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "salesrep", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created at timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated at timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "updated_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assigned rider ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "rider_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assigned at timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "assigned_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recipient name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], SalesOrder.prototype, "recepients_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recipient contact' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], SalesOrder.prototype, "recepients_contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dispatched by user ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "dispatched_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order status' }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['draft', 'confirmed', 'shipped', 'delivered', 'cancelled', 'in payment', 'paid'],
        default: 'draft'
    }),
    __metadata("design:type", String)
], SalesOrder.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'My status' }),
    (0, typeorm_1.Column)({ type: 'tinyint', width: 3 }),
    __metadata("design:type", Number)
], SalesOrder.prototype, "my_status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivered at timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "delivered_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Received by user ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SalesOrder.prototype, "received_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery image path/URL' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], SalesOrder.prototype, "delivery_image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Returned at timestamp' }),
    (0, typeorm_1.Column)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], SalesOrder.prototype, "returned_at", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => rider_entity_1.Rider, rider => rider.orders),
    (0, typeorm_1.JoinColumn)({ name: 'rider_id' }),
    __metadata("design:type", rider_entity_1.Rider)
], SalesOrder.prototype, "rider", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, client => client.orders),
    (0, typeorm_1.JoinColumn)({ name: 'client_id' }),
    __metadata("design:type", client_entity_1.Client)
], SalesOrder.prototype, "client", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => sales_order_item_entity_1.SalesOrderItem, item => item.salesOrder),
    __metadata("design:type", Array)
], SalesOrder.prototype, "items", void 0);
exports.SalesOrder = SalesOrder = __decorate([
    (0, typeorm_1.Entity)('sales_orders')
], SalesOrder);
//# sourceMappingURL=sales-order.entity.js.map