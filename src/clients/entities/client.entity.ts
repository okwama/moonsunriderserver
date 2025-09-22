import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { SalesOrder } from '../../orders/entities/sales-order.entity';

@Entity('Clients')
export class Client {
  @ApiProperty({ description: 'Client ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Client name' })
  @Column({ type: 'varchar', length: 191 })
  name: string;

  @ApiProperty({ description: 'Client address' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  address: string;

  @ApiProperty({ description: 'Latitude' })
  @Column({ type: 'double', nullable: true })
  latitude: number;

  @ApiProperty({ description: 'Longitude' })
  @Column({ type: 'double', nullable: true })
  longitude: number;

  @ApiProperty({ description: 'Client balance' })
  @Column({ type: 'decimal', precision: 11, scale: 2, nullable: true })
  balance: number;

  @ApiProperty({ description: 'Client email' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  email: string;

  @ApiProperty({ description: 'Region ID' })
  @Column()
  region_id: number;

  @ApiProperty({ description: 'Region name' })
  @Column({ type: 'varchar', length: 191 })
  region: string;

  @ApiProperty({ description: 'Route ID' })
  @Column({ nullable: true })
  route_id: number;

  @ApiProperty({ description: 'Route name' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  route_name: string;

  @ApiProperty({ description: 'Updated route ID' })
  @Column({ nullable: true })
  route_id_update: number;

  @ApiProperty({ description: 'Updated route name' })
  @Column({ type: 'varchar', length: 100, nullable: true })
  route_name_update: string;

  @ApiProperty({ description: 'Client contact' })
  @Column({ type: 'varchar', length: 191 })
  contact: string;

  @ApiProperty({ description: 'Tax PIN' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  tax_pin: string;

  @ApiProperty({ description: 'Client location' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  location: string;

  @ApiProperty({ description: 'Client status' })
  @Column({ default: 1 })
  status: number;

  @ApiProperty({ description: 'Client type' })
  @Column({ nullable: true })
  client_type: number;

  @ApiProperty({ description: 'Outlet account' })
  @Column({ nullable: true })
  outlet_account: number;

  @ApiProperty({ description: 'Country ID' })
  @Column()
  countryId: number;

  @ApiProperty({ description: 'Added by user ID' })
  @Column({ nullable: true })
  added_by: number;

  @ApiProperty({ description: 'Created at timestamp' })
  @Column({ type: 'datetime', precision: 3, default: () => 'CURRENT_TIMESTAMP(3)' })
  created_at: Date;

  // Relationships
  @OneToMany(() => SalesOrder, order => order.client)
  orders: SalesOrder[];
}
