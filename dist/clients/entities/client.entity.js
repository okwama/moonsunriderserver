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
exports.Client = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const sales_order_entity_1 = require("../../orders/entities/sales-order.entity");
let Client = class Client {
};
exports.Client = Client;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Client.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Client.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client address' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Latitude' }),
    (0, typeorm_1.Column)({ type: 'double', nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Longitude' }),
    (0, typeorm_1.Column)({ type: 'double', nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client balance' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 11, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client email' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Region ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Client.prototype, "region_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Region name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Client.prototype, "region", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Route ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "route_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Route name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "route_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated route ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "route_id_update", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated route name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "route_name_update", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client contact' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191 }),
    __metadata("design:type", String)
], Client.prototype, "contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax PIN' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "tax_pin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client location' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 191, nullable: true }),
    __metadata("design:type", String)
], Client.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client status' }),
    (0, typeorm_1.Column)({ default: 1 }),
    __metadata("design:type", Number)
], Client.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client type' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "client_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Outlet account' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "outlet_account", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Country ID' }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Client.prototype, "countryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Added by user ID' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Client.prototype, "added_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created at timestamp' }),
    (0, typeorm_1.Column)({ type: 'datetime', precision: 3, default: () => 'CURRENT_TIMESTAMP(3)' }),
    __metadata("design:type", Date)
], Client.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => sales_order_entity_1.SalesOrder, order => order.client),
    __metadata("design:type", Array)
], Client.prototype, "orders", void 0);
exports.Client = Client = __decorate([
    (0, typeorm_1.Entity)('Clients')
], Client);
//# sourceMappingURL=client.entity.js.map