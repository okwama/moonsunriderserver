import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Rider } from '../../riders/entities/rider.entity';
import { Client } from '../../clients/entities/client.entity';
import { SalesOrderItem } from './sales-order-item.entity';

@Entity('sales_orders')
export class SalesOrder {
  @ApiProperty({ description: 'Order ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Sales order number' })
  @Column({ type: 'varchar', length: 20, unique: true })
  so_number: string;

  @ApiProperty({ description: 'Client ID' })
  @Column()
  client_id: number;

  @ApiProperty({ description: 'Order date' })
  @Column({ type: 'date' })
  order_date: Date;

  @ApiProperty({ description: 'Expected delivery date' })
  @Column({ type: 'date', nullable: true })
  expected_delivery_date: Date;

  @ApiProperty({ description: 'Order subtotal' })
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0.00 })
  subtotal: number;

  @ApiProperty({ description: 'Tax amount' })
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0.00 })
  tax_amount: number;

  @ApiProperty({ description: 'Total amount' })
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0.00 })
  total_amount: number;

  @ApiProperty({ description: 'Net price' })
  @Column({ type: 'decimal', precision: 11, scale: 2 })
  net_price: number;

  @ApiProperty({ description: 'Order notes' })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'Created by user ID' })
  @Column({ nullable: true })
  created_by: number;

  @ApiProperty({ description: 'Sales representative ID' })
  @Column({ nullable: true })
  salesrep: number;

  @ApiProperty({ description: 'Created at timestamp' })
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ApiProperty({ description: 'Updated at timestamp' })
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @ApiProperty({ description: 'Assigned rider ID' })
  @Column({ nullable: true })
  rider_id: number;

  @ApiProperty({ description: 'Assigned at timestamp' })
  @Column({ type: 'timestamp', nullable: true })
  assigned_at: Date;

  @ApiProperty({ description: 'Recipient name' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  recepients_name: string;

  @ApiProperty({ description: 'Recipient contact' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  recepients_contact: string;

  @ApiProperty({ description: 'Dispatched by user ID' })
  @Column({ nullable: true })
  dispatched_by: number;

  @ApiProperty({ description: 'Order status' })
  @Column({ 
    type: 'enum', 
    enum: ['draft', 'confirmed', 'shipped', 'delivered', 'cancelled', 'in payment', 'paid'],
    default: 'draft'
  })
  status: string;

  @ApiProperty({ description: 'My status' })
  @Column({ type: 'tinyint', width: 3 })
  my_status: number;

  @ApiProperty({ description: 'Delivered at timestamp' })
  @Column({ type: 'timestamp', nullable: true })
  delivered_at: Date;

  @ApiProperty({ description: 'Received by user ID' })
  @Column()
  received_by: number;

  @ApiProperty({ description: 'Delivery image path/URL' })
  @Column({ type: 'varchar', length: 500, nullable: true })
  delivery_image: string;

  @ApiProperty({ description: 'Returned at timestamp' })
  @Column({ type: 'datetime', nullable: true })
  returned_at: Date;

  // Relationships
  @ManyToOne(() => Rider, rider => rider.orders)
  @JoinColumn({ name: 'rider_id' })
  rider: Rider;

  @ManyToOne(() => Client, client => client.orders)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @OneToMany(() => SalesOrderItem, item => item.salesOrder)
  items: SalesOrderItem[];
}
