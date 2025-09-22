import { ApiProperty } from '@nestjs/swagger';

export class OrderItemDto {
  @ApiProperty({ description: 'Order item ID' })
  id: number;

  @ApiProperty({ description: 'Product ID' })
  product_id: number;

  @ApiProperty({ description: 'Product name' })
  product_name: string;

  @ApiProperty({ description: 'Quantity ordered' })
  quantity: number;

  @ApiProperty({ description: 'Unit price' })
  unit_price: number;

  @ApiProperty({ description: 'Total price' })
  total_price: number;

  @ApiProperty({ description: 'Shipped quantity' })
  shipped_quantity: number;
}

export class OrderResponseDto {
  @ApiProperty({ description: 'Order ID' })
  id: number;

  @ApiProperty({ description: 'Sales order number' })
  so_number: string;

  @ApiProperty({ description: 'Client ID' })
  client_id: number;

  @ApiProperty({ description: 'Client name' })
  client_name: string;

  @ApiProperty({ description: 'Client contact' })
  client_contact: string;

  @ApiProperty({ description: 'Client address' })
  client_address: string;

  @ApiProperty({ description: 'Order date' })
  order_date: Date;

  @ApiProperty({ description: 'Expected delivery date' })
  expected_delivery_date: Date;

  @ApiProperty({ description: 'Order subtotal' })
  subtotal: number;

  @ApiProperty({ description: 'Tax amount' })
  tax_amount: number;

  @ApiProperty({ description: 'Total amount' })
  total_amount: number;

  @ApiProperty({ description: 'Order status' })
  status: string;

  @ApiProperty({ description: 'Assigned rider ID' })
  rider_id: number;

  @ApiProperty({ description: 'Recipient name' })
  recepients_name: string;

  @ApiProperty({ description: 'Recipient contact' })
  recepients_contact: string;

  @ApiProperty({ description: 'Delivery image path/URL' })
  delivery_image: string;

  @ApiProperty({ description: 'Order items' })
  items: OrderItemDto[];

  @ApiProperty({ description: 'Created at timestamp' })
  created_at: Date;

  @ApiProperty({ description: 'Assigned at timestamp' })
  assigned_at: Date;

  @ApiProperty({ description: 'Delivered at timestamp' })
  delivered_at: Date;
}
