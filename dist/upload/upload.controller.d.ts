import { UploadService } from './upload.service';
export declare class UploadController {
    private readonly uploadService;
    constructor(uploadService: UploadService);
    uploadDeliveryImage(orderId: number, file: Express.Multer.File): Promise<{
        url: string;
        publicId: string;
    }>;
    uploadSignature(orderId: number, file: Express.Multer.File): Promise<{
        url: string;
        publicId: string;
    }>;
}
