import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsIn, IsOptional, IsNumber } from 'class-validator';

export class UpdateOrderStatusDto {
  @ApiProperty({ 
    description: 'Order status',
    enum: ['draft', 'confirmed', 'shipped', 'delivered', 'cancelled', 'in payment', 'paid']
  })
  @IsString()
  @IsIn(['draft', 'confirmed', 'shipped', 'delivered', 'cancelled', 'in payment', 'paid'])
  status: string;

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

  @ApiProperty({ description: 'Notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
