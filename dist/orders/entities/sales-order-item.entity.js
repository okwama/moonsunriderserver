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
exports.SalesOrderItem = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const sales_order_entity_1 = require("./sales-order.entity");
const product_entity_1 = require("../../products/entities/product.entity");
let SalesOrderItem = class SalesOrderItem {
};
exports.SalesOrderItem = SalesOrderItem;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order item ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sales order ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "sales_order_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Product ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "product_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity ordered' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unit price' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "unit_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax amount' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 11, scale: 2 }),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "tax_amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total price' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "total_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax type' }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['16%', 'zero_rated', 'exempted'],
        default: '16%'
    }),
    __metadata("design:type", String)
], SalesOrderItem.prototype, "tax_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Net price' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 11, scale: 2 }),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "net_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Shipped quantity' }),
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], SalesOrderItem.prototype, "shipped_quantity", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => sales_order_entity_1.SalesOrder, order => order.items),
    (0, typeorm_1.JoinColumn)({ name: 'sales_order_id' }),
    __metadata("design:type", sales_order_entity_1.SalesOrder)
], SalesOrderItem.prototype, "salesOrder", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_entity_1.Product)
], SalesOrderItem.prototype, "product", void 0);
exports.SalesOrderItem = SalesOrderItem = __decorate([
    (0, typeorm_1.Entity)('sales_order_items')
], SalesOrderItem);
//# sourceMappingURL=sales-order-item.entity.js.map