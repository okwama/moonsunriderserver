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
exports.UploadService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cloudinary_1 = require("cloudinary");
let UploadService = class UploadService {
    constructor(configService) {
        this.configService = configService;
        cloudinary_1.v2.config({
            cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
            api_key: this.configService.get('CLOUDINARY_API_KEY'),
            api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
        });
    }
    async uploadDeliveryImage(file, orderId) {
        try {
            if (!file.mimetype.startsWith('image/')) {
                throw new common_1.BadRequestException('Only image files are allowed');
            }
            const maxSize = 5 * 1024 * 1024;
            if (file.size > maxSize) {
                throw new common_1.BadRequestException('File size must be less than 5MB');
            }
            const uploadResult = await new Promise((resolve, reject) => {
                cloudinary_1.v2.uploader.upload_stream({
                    folder: 'delivery-images',
                    public_id: `delivery-${orderId}-${Date.now()}`,
                    transformation: [
                        { width: 800, height: 600, crop: 'limit' },
                        { quality: 'auto' },
                        { format: 'jpg' },
                    ],
                    tags: ['delivery', `order-${orderId}`],
                }, (error, result) => {
                    if (error) {
                        reject(error);
                    }
                    else {
                        resolve(result);
                    }
                }).end(file.buffer);
            });
            return {
                url: uploadResult.secure_url,
                publicId: uploadResult.public_id,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to upload image: ${error.message}`);
        }
    }
    async deleteImage(publicId) {
        try {
            await cloudinary_1.v2.uploader.destroy(publicId);
        }
        catch (error) {
            console.error('Failed to delete image from Cloudinary:', error);
        }
    }
    async uploadSignatureImage(file, orderId) {
        try {
            if (!file.mimetype.startsWith('image/')) {
                throw new common_1.BadRequestException('Only image files are allowed');
            }
            const uploadResult = await new Promise((resolve, reject) => {
                cloudinary_1.v2.uploader.upload_stream({
                    folder: 'signature-images',
                    public_id: `signature-${orderId}-${Date.now()}`,
                    transformation: [
                        { width: 400, height: 200, crop: 'limit' },
                        { quality: 'auto' },
                        { format: 'png' },
                    ],
                    tags: ['signature', `order-${orderId}`],
                }, (error, result) => {
                    if (error) {
                        reject(error);
                    }
                    else {
                        resolve(result);
                    }
                }).end(file.buffer);
            });
            return {
                url: uploadResult.secure_url,
                publicId: uploadResult.public_id,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to upload signature: ${error.message}`);
        }
    }
};
exports.UploadService = UploadService;
exports.UploadService = UploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], UploadService);
//# sourceMappingURL=upload.service.js.map