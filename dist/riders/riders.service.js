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
exports.RidersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const rider_entity_1 = require("./entities/rider.entity");
let RidersService = class RidersService {
    constructor(riderRepository, jwtService) {
        this.riderRepository = riderRepository;
        this.jwtService = jwtService;
    }
    async login(loginDto) {
        const { identifier, password } = loginDto;
        const rider = await this.riderRepository.findOne({
            where: [
                { contact: identifier },
                { id_number: identifier },
            ],
        });
        if (!rider) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (rider.password) {
            const isPasswordValid = await bcrypt.compare(password, rider.password);
            if (!isPasswordValid) {
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
        }
        else {
        }
        const payload = {
            sub: rider.id,
            name: rider.name,
            contact: rider.contact,
            type: 'rider'
        };
        const token = this.jwtService.sign(payload);
        await this.riderRepository.update(rider.id, { token });
        return {
            rider: this.mapToResponseDto(rider),
            access_token: token,
        };
    }
    async findById(id) {
        const rider = await this.riderRepository.findOne({
            where: { id },
        });
        if (!rider) {
            throw new common_1.NotFoundException('Rider not found');
        }
        return this.mapToResponseDto(rider);
    }
    async findByContact(contact) {
        const rider = await this.riderRepository.findOne({
            where: { contact },
        });
        if (!rider) {
            throw new common_1.NotFoundException('Rider not found');
        }
        return this.mapToResponseDto(rider);
    }
    async updateDeviceInfo(id, deviceId, deviceName) {
        const rider = await this.riderRepository.findOne({
            where: { id },
        });
        if (!rider) {
            throw new common_1.NotFoundException('Rider not found');
        }
        await this.riderRepository.update(id, {
            device_id: deviceId,
            device_name: deviceName,
            device_status: 'active',
        });
        return this.mapToResponseDto(rider);
    }
    async logout(id) {
        await this.riderRepository.update(id, { token: null });
        return { message: 'Logged out successfully' };
    }
    async getDeliveryHistory(id) {
        const rider = await this.riderRepository.findOne({
            where: { id },
            relations: ['orders', 'orders.client', 'orders.items', 'orders.items.product'],
        });
        if (!rider) {
            throw new common_1.NotFoundException('Rider not found');
        }
        const deliveredOrders = rider.orders.filter(order => order.status === 'delivered');
        return {
            rider: this.mapToResponseDto(rider),
            deliveryHistory: deliveredOrders.map(order => ({
                orderId: order.id,
                orderNumber: order.so_number,
                clientName: order.client?.name,
                clientContact: order.client?.contact,
                clientAddress: order.client?.address,
                totalAmount: order.total_amount,
                deliveredAt: order.delivered_at,
                items: order.items.map(item => ({
                    productName: item.product?.name,
                    quantity: item.quantity,
                    unitPrice: item.unit_price,
                    totalPrice: item.total_price,
                })),
            })),
        };
    }
    mapToResponseDto(rider) {
        return {
            id: rider.id,
            name: rider.name,
            contact: rider.contact,
            id_number: rider.id_number,
            company_id: rider.company_id,
            company: rider.company,
            status: rider.status,
            device_id: rider.device_id,
            device_name: rider.device_name,
            device_status: rider.device_status,
        };
    }
};
exports.RidersService = RidersService;
exports.RidersService = RidersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(rider_entity_1.Rider)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService])
], RidersService);
//# sourceMappingURL=riders.service.js.map