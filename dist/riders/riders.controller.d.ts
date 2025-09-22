import { RidersService } from './riders.service';
import { RiderLoginDto } from './dto/rider-login.dto';
import { RiderResponseDto } from './dto/rider-response.dto';
export declare class RidersController {
    private readonly ridersService;
    constructor(ridersService: RidersService);
    login(loginDto: RiderLoginDto): Promise<{
        rider: RiderResponseDto;
        access_token: string;
    }>;
    logout(req: any): Promise<{
        message: string;
    }>;
    getProfile(req: any): Promise<RiderResponseDto>;
    updateDeviceInfo(req: any, deviceInfo: {
        deviceId: string;
        deviceName: string;
    }): Promise<RiderResponseDto>;
    getDeliveryHistory(req: any): Promise<{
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
    findById(id: number): Promise<RiderResponseDto>;
    findByContact(contact: string): Promise<RiderResponseDto>;
}
