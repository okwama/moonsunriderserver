import { Controller, Get, Put, Post, Param, Body, UseGuards, Request, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { OrdersService } from './orders.service';
import { OrderResponseDto } from './dto/order-response.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { CompleteDeliveryDto } from './dto/complete-delivery.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('assigned')
  @ApiOperation({ summary: 'Get assigned orders for rider' })
  @ApiResponse({ status: 200, description: 'Assigned orders retrieved successfully', type: [OrderResponseDto] })
  async getAssignedOrders(@Request() req): Promise<OrderResponseDto[]> {
    return this.ordersService.getAssignedOrders(req.user.sub);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiResponse({ status: 200, description: 'Order retrieved successfully', type: OrderResponseDto })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async getOrderById(@Param('id') id: number, @Request() req): Promise<OrderResponseDto> {
    return this.ordersService.getOrderById(id, req.user.sub);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update order status' })
  @ApiResponse({ status: 200, description: 'Order status updated successfully', type: OrderResponseDto })
  @ApiResponse({ status: 400, description: 'Invalid status transition' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async updateOrderStatus(
    @Param('id') id: number,
    @Body() updateDto: UpdateOrderStatusDto,
    @Request() req
  ): Promise<OrderResponseDto> {
    return this.ordersService.updateOrderStatus(id, req.user.sub, updateDto);
  }

  @Post(':id/start-delivery')
  @ApiOperation({ summary: 'Start delivery for an order' })
  @ApiResponse({ status: 200, description: 'Delivery started successfully', type: OrderResponseDto })
  @ApiResponse({ status: 400, description: 'Order must be confirmed before starting delivery' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async startDelivery(@Param('id') id: number, @Request() req): Promise<OrderResponseDto> {
    return this.ordersService.startDelivery(id, req.user.sub);
  }

  @Post(':id/complete-delivery')
  @ApiOperation({ summary: 'Complete delivery for an order with optional image' })
  @ApiResponse({ status: 200, description: 'Delivery completed successfully', type: OrderResponseDto })
  @ApiResponse({ status: 400, description: 'Order must be shipped before completing delivery' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('delivery_image', {
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
      },
    }),
  )
  async completeDelivery(
    @Param('id') id: number,
    @Body() deliveryData: CompleteDeliveryDto,
    @UploadedFile() deliveryImage?: Express.Multer.File,
    @Request() req?,
  ): Promise<OrderResponseDto> {
    return this.ordersService.completeDelivery(id, req.user.sub, deliveryData, deliveryImage);
  }

  @Get('delivery-history')
  @ApiOperation({ summary: 'Get delivery history for rider' })
  @ApiResponse({ status: 200, description: 'Delivery history retrieved successfully', type: [OrderResponseDto] })
  async getDeliveryHistory(@Request() req): Promise<OrderResponseDto[]> {
    return this.ordersService.getDeliveryHistory(req.user.sub);
  }
}
