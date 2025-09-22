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
exports.RiderResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RiderResponseDto {
}
exports.RiderResponseDto = RiderResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider ID' }),
    __metadata("design:type", Number)
], RiderResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider name' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider contact number' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider ID number' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "id_number", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company ID' }),
    __metadata("design:type", Number)
], RiderResponseDto.prototype, "company_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company name' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "company", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rider status' }),
    __metadata("design:type", Number)
], RiderResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device ID' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "device_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device name' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "device_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Device status' }),
    __metadata("design:type", String)
], RiderResponseDto.prototype, "device_status", void 0);
//# sourceMappingURL=rider-response.dto.js.map