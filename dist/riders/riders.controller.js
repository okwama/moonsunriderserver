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
exports.RidersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const riders_service_1 = require("./riders.service");
const rider_login_dto_1 = require("./dto/rider-login.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let RidersController = class RidersController {
    constructor(ridersService) {
        this.ridersService = ridersService;
    }
    async login(loginDto) {
        return this.ridersService.login(loginDto);
    }
    async logout(req) {
        return this.ridersService.logout(req.user.sub);
    }
    async getProfile(req) {
        return this.ridersService.findById(req.user.sub);
    }
    async updateDeviceInfo(req, deviceInfo) {
        return this.ridersService.updateDeviceInfo(req.user.sub, deviceInfo.deviceId, deviceInfo.deviceName);
    }
    async getDeliveryHistory(req) {
        return this.ridersService.getDeliveryHistory(req.user.sub);
    }
    async findById(id) {
        return this.ridersService.findById(id);
    }
    async findByContact(contact) {
        return this.ridersService.findByContact(contact);
    }
};
exports.RidersController = RidersController;
__decorate([
    (0, common_1.Post)('login'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider login' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Login successful' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Invalid credentials' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rider_login_dto_1.RiderLoginDto]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Rider logout' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Logout successful' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "logout", null);
__decorate([
    (0, common_1.Get)('profile'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get rider profile' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Profile retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Rider not found' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Put)('device-info'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update rider device information' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Device info updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Rider not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "updateDeviceInfo", null);
__decorate([
    (0, common_1.Get)('delivery-history'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get rider delivery history' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Delivery history retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Rider not found' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "getDeliveryHistory", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get rider by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Rider retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Rider not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "findById", null);
__decorate([
    (0, common_1.Get)('contact/:contact'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get rider by contact number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Rider retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Rider not found' }),
    __param(0, (0, common_1.Param)('contact')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RidersController.prototype, "findByContact", null);
exports.RidersController = RidersController = __decorate([
    (0, swagger_1.ApiTags)('Riders'),
    (0, common_1.Controller)('riders'),
    __metadata("design:paramtypes", [riders_service_1.RidersService])
], RidersController);
//# sourceMappingURL=riders.controller.js.map