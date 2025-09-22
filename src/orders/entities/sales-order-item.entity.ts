import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { SalesOrder } from './sales-order.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('sales_order_items')
export class SalesOrderItem {
  @ApiProperty({ description: 'Order item ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Sales order ID' })
  @Column()
  sales_order_id: number;

  @ApiProperty({ description: 'Product ID' })
  @Column()
  product_id: number;

  @ApiProperty({ description: 'Quantity ordered' })
  @Column()
  quantity: number;

  @ApiProperty({ description: 'Unit price' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unit_price: number;

  @ApiProperty({ description: 'Tax amount' })
  @Column({ type: 'decimal', precision: 11, scale: 2 })
  tax_amount: number;

  @ApiProperty({ description: 'Total price' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  total_price: number;

  @ApiProperty({ description: 'Tax type' })
  @Column({ 
    type: 'enum', 
    enum: ['16%', 'zero_rated', 'exempted'],
    default: '16%'
  })
  tax_type: string;

  @ApiProperty({ description: 'Net price' })
  @Column({ type: 'decimal', precision: 11, scale: 2 })
  net_price: number;

  @ApiProperty({ description: 'Shipped quantity' })
  @Column({ default: 0 })
  shipped_quantity: number;

  // Relationships
  @ManyToOne(() => SalesOrder, order => order.items)
  @JoinColumn({ name: 'sales_order_id' })
  salesOrder: SalesOrder;

  @ManyToOne(() => Product)
  @JoinColumn({ name: 'product_id' })
  product: Product;
}
