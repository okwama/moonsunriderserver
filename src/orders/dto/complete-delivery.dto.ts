import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CompleteDeliveryDto {
  @ApiProperty({ description: 'Delivery photo path/URL', required: false })
  @IsOptional()
  @IsString()
  delivery_image?: string;

  @ApiProperty({ description: 'Recipient name', required: false })
  @IsOptional()
  @IsString()
  recepients_name?: string;

  @ApiProperty({ description: 'Recipient contact', required: false })
  @IsOptional()
  @IsString()
  recepients_contact?: string;

  @ApiProperty({ description: 'Received by user ID', required: false })
  @IsOptional()
  @IsNumber()
  received_by?: number;

  @ApiProperty({ description: 'Delivery notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
