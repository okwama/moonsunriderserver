import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { SalesOrder } from '../../orders/entities/sales-order.entity';

@Entity('Riders')
export class Rider {
  @ApiProperty({ description: 'Rider ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Rider name' })
  @Column({ type: 'varchar', length: 191 })
  name: string;

  @ApiProperty({ description: 'Rider contact number' })
  @Column({ type: 'varchar', length: 191 })
  contact: string;

  @ApiProperty({ description: 'Rider ID number' })
  @Column({ type: 'varchar', length: 191 })
  id_number: string;

  @ApiProperty({ description: 'Company ID' })
  @Column()
  company_id: number;

  @ApiProperty({ description: 'Company name' })
  @Column({ type: 'varchar', length: 191 })
  company: string;

  @ApiProperty({ description: 'Rider status' })
  @Column({ nullable: true })
  status: number;

  @ApiProperty({ description: 'Rider password' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  password: string;

  @ApiProperty({ description: 'Device ID' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  device_id: string;

  @ApiProperty({ description: 'Device name' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  device_name: string;

  @ApiProperty({ description: 'Device status' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  device_status: string;

  @ApiProperty({ description: 'Authentication token' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  token: string;

  // Relationships
  @OneToMany(() => SalesOrder, order => order.rider)
  orders: SalesOrder[];
}
