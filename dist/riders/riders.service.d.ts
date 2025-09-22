import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Rider } from './entities/rider.entity';
import { RiderLoginDto } from './dto/rider-login.dto';
import { RiderResponseDto } from './dto/rider-response.dto';
export declare class RidersService {
    private riderRepository;
    private jwtService;
    constructor(riderRepository: Repository<Rider>, jwtService: JwtService);
    login(loginDto: RiderLoginDto): Promise<{
        rider: RiderResponseDto;
        access_token: string;
    }>;
    findById(id: number): Promise<RiderResponseDto>;
    findByContact(contact: string): Promise<RiderResponseDto>;
    updateDeviceInfo(id: number, deviceId: string, deviceName: string): Promise<RiderResponseDto>;
    logout(id: number): Promise<{
        message: string;
    }>;
    getDeliveryHistory(id: number): Promise<{
        rider: RiderResponseDto;
        deliveryHistory: {
            orderId: number;
            orderNumber: string;
            clientName: string;
            clientContact: string;
            clientAddress: string;
            totalAmount: number;
            deliveredAt: Date;
            items: {
                productName: string;
                quantity: number;
                unitPrice: number;
                totalPrice: number;
            }[];
        }[];
    }>;
    private mapToResponseDto;
}
