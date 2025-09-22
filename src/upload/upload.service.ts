import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class UploadService {
  constructor(private configService: ConfigService) {
    // Configure Cloudinary
    cloudinary.config({
      cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
    });
  }

  /**
   * Upload delivery image to Cloudinary
   * @param file - The uploaded file buffer
   * @param orderId - Order ID for organizing uploads
   * @returns Promise with the uploaded image URL
   */
  async uploadDeliveryImage(
    file: Express.Multer.File,
    orderId: number,
  ): Promise<{ url: string; publicId: string }> {
    try {
      // Validate file type
      if (!file.mimetype.startsWith('image/')) {
        throw new BadRequestException('Only image files are allowed');
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        throw new BadRequestException('File size must be less than 5MB');
      }

      // Upload to Cloudinary
      const uploadResult: UploadApiResponse = await new Promise(
        (resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              folder: 'delivery-images',
              public_id: `delivery-${orderId}-${Date.now()}`,
              transformation: [
                { width: 800, height: 600, crop: 'limit' },
                { quality: 'auto' },
                { format: 'jpg' },
              ],
              tags: ['delivery', `order-${orderId}`],
            },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            },
          ).end(file.buffer);
        },
      );

      return {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      };
    } catch (error) {
      throw new BadRequestException(
        `Failed to upload image: ${error.message}`,
      );
    }
  }

  /**
   * Delete image from Cloudinary
   * @param publicId - The public ID of the image to delete
   */
  async deleteImage(publicId: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      // Log error but don't throw - image deletion failure shouldn't break the flow
      console.error('Failed to delete image from Cloudinary:', error);
    }
  }

  /**
   * Upload signature image to Cloudinary
   * @param file - The uploaded signature file buffer
   * @param orderId - Order ID for organizing uploads
   * @returns Promise with the uploaded signature URL
   */
  async uploadSignatureImage(
    file: Express.Multer.File,
    orderId: number,
  ): Promise<{ url: string; publicId: string }> {
    try {
      // Validate file type
      if (!file.mimetype.startsWith('image/')) {
        throw new BadRequestException('Only image files are allowed');
      }

      // Upload to Cloudinary
      const uploadResult: UploadApiResponse = await new Promise(
        (resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              folder: 'signature-images',
              public_id: `signature-${orderId}-${Date.now()}`,
              transformation: [
                { width: 400, height: 200, crop: 'limit' },
                { quality: 'auto' },
                { format: 'png' },
              ],
              tags: ['signature', `order-${orderId}`],
            },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            },
          ).end(file.buffer);
        },
      );

      return {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      };
    } catch (error) {
      throw new BadRequestException(
        `Failed to upload signature: ${error.message}`,
      );
    }
  }
}
