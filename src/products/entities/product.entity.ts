import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { SalesOrderItem } from '../../orders/entities/sales-order-item.entity';

@Entity('Product')
export class Product {
  @ApiProperty({ description: 'Product ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Product name' })
  @Column({ type: 'varchar', length: 191 })
  name: string;

  @ApiProperty({ description: 'Category ID' })
  @Column()
  category_id: number;

  @ApiProperty({ description: 'Category name' })
  @Column({ type: 'varchar', length: 191 })
  category: string;

  @ApiProperty({ description: 'Unit cost' })
  @Column({ type: 'decimal', precision: 11, scale: 2 })
  unit_cost: number;

  @ApiProperty({ description: 'Product description' })
  @Column({ type: 'varchar', length: 191, nullable: true })
  description: string;

  @ApiProperty({ description: 'Current stock' })
  @Column({ nullable: true })
  currentStock: number;

  @ApiProperty({ description: 'Created at timestamp' })
  @Column({ type: 'datetime', precision: 3, default: () => 'CURRENT_TIMESTAMP(3)' })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at timestamp' })
  @Column({ type: 'datetime', precision: 3 })
  updatedAt: Date;

  @ApiProperty({ description: 'Client ID' })
  @Column({ nullable: true })
  clientId: number;

  @ApiProperty({ description: 'Product image URL' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string;

  @ApiProperty({ description: 'Unit cost in NGN' })
  @Column({ type: 'decimal', precision: 11, scale: 2, nullable: true })
  unit_cost_ngn: number;

  @ApiProperty({ description: 'Unit cost in TZS' })
  @Column({ type: 'decimal', precision: 11, scale: 2, nullable: true })
  unit_cost_tzs: number;

  // Relationships
  @OneToMany(() => SalesOrderItem, item => item.product)
  orderItems: SalesOrderItem[];
}
