import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Rider } from './entities/rider.entity';
import { RiderLoginDto } from './dto/rider-login.dto';
import { RiderResponseDto } from './dto/rider-response.dto';

@Injectable()
export class RidersService {
  constructor(
    @InjectRepository(Rider)
    private riderRepository: Repository<Rider>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: RiderLoginDto) {
    const { identifier, password } = loginDto;

    // Find rider by contact or ID number
    const rider = await this.riderRepository.findOne({
      where: [
        { contact: identifier },
        { id_number: identifier },
      ],
    });

    if (!rider) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if rider has password (some might not have passwords set)
    if (rider.password) {
      const isPasswordValid = await bcrypt.compare(password, rider.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }
    } else {
      // If no password is set, allow login with any password for now
      // In production, you might want to require password setup
    }

    // Generate JWT token
    const payload = { 
      sub: rider.id, 
      name: rider.name, 
      contact: rider.contact,
      type: 'rider'
    };
    
    const token = this.jwtService.sign(payload);

    // Update rider token
    await this.riderRepository.update(rider.id, { token });

    return {
      rider: this.mapToResponseDto(rider),
      access_token: token,
    };
  }

  async findById(id: number): Promise<RiderResponseDto> {
    const rider = await this.riderRepository.findOne({
      where: { id },
    });

    if (!rider) {
      throw new NotFoundException('Rider not found');
    }

    return this.mapToResponseDto(rider);
  }

  async findByContact(contact: string): Promise<RiderResponseDto> {
    const rider = await this.riderRepository.findOne({
      where: { contact },
    });

    if (!rider) {
      throw new NotFoundException('Rider not found');
    }

    return this.mapToResponseDto(rider);
  }

  async updateDeviceInfo(id: number, deviceId: string, deviceName: string) {
    const rider = await this.riderRepository.findOne({
      where: { id },
    });

    if (!rider) {
      throw new NotFoundException('Rider not found');
    }

    await this.riderRepository.update(id, {
      device_id: deviceId,
      device_name: deviceName,
      device_status: 'active',
    });

    return this.mapToResponseDto(rider);
  }

  async logout(id: number) {
    await this.riderRepository.update(id, { token: null });
    return { message: 'Logged out successfully' };
  }

  async getDeliveryHistory(id: number) {
    const rider = await this.riderRepository.findOne({
      where: { id },
      relations: ['orders', 'orders.client', 'orders.items', 'orders.items.product'],
    });

    if (!rider) {
      throw new NotFoundException('Rider not found');
    }

    // Filter delivered orders
    const deliveredOrders = rider.orders.filter(order => order.status === 'delivered');

    return {
      rider: this.mapToResponseDto(rider),
      deliveryHistory: deliveredOrders.map(order => ({
        orderId: order.id,
        orderNumber: order.so_number,
        clientName: order.client?.name,
        clientContact: order.client?.contact,
        clientAddress: order.client?.address,
        totalAmount: order.total_amount,
        deliveredAt: order.delivered_at,
        items: order.items.map(item => ({
          productName: item.product?.name,
          quantity: item.quantity,
          unitPrice: item.unit_price,
          totalPrice: item.total_price,
        })),
      })),
    };
  }

  private mapToResponseDto(rider: Rider): RiderResponseDto {
    return {
      id: rider.id,
      name: rider.name,
      contact: rider.contact,
      id_number: rider.id_number,
      company_id: rider.company_id,
      company: rider.company,
      status: rider.status,
      device_id: rider.device_id,
      device_name: rider.device_name,
      device_status: rider.device_status,
    };
  }
}
