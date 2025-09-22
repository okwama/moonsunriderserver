import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Param,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { UploadService } from './upload.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Upload')
@Controller('upload')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('delivery-image/:orderId')
  @ApiOperation({ summary: 'Upload delivery completion image' })
  @ApiResponse({ 
    status: 201, 
    description: 'Image uploaded successfully',
    schema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'URL of the uploaded image' },
        publicId: { type: 'string', description: 'Public ID for image management' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Invalid file or upload failed' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('image', {
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
      },
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new BadRequestException('Only image files are allowed'), false);
        }
        callback(null, true);
      },
    }),
  )
  async uploadDeliveryImage(
    @Param('orderId') orderId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No image file provided');
    }

    return await this.uploadService.uploadDeliveryImage(file, orderId);
  }

  @Post('signature/:orderId')
  @ApiOperation({ summary: 'Upload delivery signature image' })
  @ApiResponse({ 
    status: 201, 
    description: 'Signature uploaded successfully',
    schema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'URL of the uploaded signature' },
        publicId: { type: 'string', description: 'Public ID for signature management' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Invalid file or upload failed' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('signature', {
      limits: {
        fileSize: 2 * 1024 * 1024, // 2MB limit for signatures
      },
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new BadRequestException('Only image files are allowed'), false);
        }
        callback(null, true);
      },
    }),
  )
  async uploadSignature(
    @Param('orderId') orderId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No signature file provided');
    }

    return await this.uploadService.uploadSignatureImage(file, orderId);
  }
}
