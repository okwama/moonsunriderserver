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
exports.Rider = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const sales_order_entity_1 = require("../../orders/entities/sales-order.entity");
let Rider = class Rider {
};
exports.Rider = Rider;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Rider.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Rider.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider contact number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Rider.prototype, "contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider ID number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Rider.prototype, "id_number", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Rider.prototype, "company_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Rider.prototype, "company", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider status' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Rider.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider password' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Rider.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device ID' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Rider.prototype, "device_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Rider.prototype, "device_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device status' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Rider.prototype, "device_status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Authentication token' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Rider.prototype, "token", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => sales_order_entity_1.SalesOrder, order => order.rider),
    __metadata("design:type", Array)
], Rider.prototype, "orders", void 0);
exports.Rider = Rider = __decorate([
    (0, typeorm_1.Entity)('Riders')
], Rider);
//# sourceMappingURL=rider.entity.js.map