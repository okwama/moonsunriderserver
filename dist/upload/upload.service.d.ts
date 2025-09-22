import { ConfigService } from '@nestjs/config';
export declare class UploadService {
    private configService;
    constructor(configService: ConfigService);
    uploadDeliveryImage(file: Express.Multer.File, orderId: number): Promise<{
        url: string;
        publicId: string;
    }>;
    deleteImage(publicId: string): Promise<void>;
    uploadSignatureImage(file: Express.Multer.File, orderId: number): Promise<{
        url: string;
        publicId: string;
    }>;
}
