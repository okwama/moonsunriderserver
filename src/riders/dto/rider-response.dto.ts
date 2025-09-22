import { ApiProperty } from '@nestjs/swagger';

export class RiderResponseDto {
  @ApiProperty({ description: 'Rider ID' })
  id: number;

  @ApiProperty({ description: 'Rider name' })
  name: string;

  @ApiProperty({ description: 'Rider contact number' })
  contact: string;

  @ApiProperty({ description: 'Rider ID number' })
  id_number: string;

  @ApiProperty({ description: 'Company ID' })
  company_id: number;

  @ApiProperty({ description: 'Company name' })
  company: string;

  @ApiProperty({ description: 'Rider status' })
  status: number;

  @ApiProperty({ description: 'Device ID' })
  device_id?: string;

  @ApiProperty({ description: 'Device name' })
  device_name?: string;

  @ApiProperty({ description: 'Device status' })
  device_status?: string;
}
