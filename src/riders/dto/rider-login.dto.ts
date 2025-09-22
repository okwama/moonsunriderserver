import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class RiderLoginDto {
  @ApiProperty({ description: 'Rider contact number or ID number' })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ description: 'Rider password' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
