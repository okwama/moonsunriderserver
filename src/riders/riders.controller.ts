import { Controller, Post, Get, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RidersService } from './riders.service';
import { RiderLoginDto } from './dto/rider-login.dto';
import { RiderResponseDto } from './dto/rider-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Riders')
@Controller('riders')
export class RidersController {
  constructor(private readonly ridersService: RidersService) {}

  @Post('login')
  @ApiOperation({ summary: 'Rider login' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: RiderLoginDto) {
    return this.ridersService.login(loginDto);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Rider logout' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  async logout(@Request() req) {
    return this.ridersService.logout(req.user.sub);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get rider profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Rider not found' })
  async getProfile(@Request() req): Promise<RiderResponseDto> {
    return this.ridersService.findById(req.user.sub);
  }

  @Put('device-info')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update rider device information' })
  @ApiResponse({ status: 200, description: 'Device info updated successfully' })
  @ApiResponse({ status: 404, description: 'Rider not found' })
  async updateDeviceInfo(
    @Request() req,
    @Body() deviceInfo: { deviceId: string; deviceName: string }
  ): Promise<RiderResponseDto> {
    return this.ridersService.updateDeviceInfo(
      req.user.sub,
      deviceInfo.deviceId,
      deviceInfo.deviceName
    );
  }

  @Get('delivery-history')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get rider delivery history' })
  @ApiResponse({ status: 200, description: 'Delivery history retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Rider not found' })
  async getDeliveryHistory(@Request() req) {
    return this.ridersService.getDeliveryHistory(req.user.sub);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get rider by ID' })
  @ApiResponse({ status: 200, description: 'Rider retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Rider not found' })
  async findById(@Param('id') id: number): Promise<RiderResponseDto> {
    return this.ridersService.findById(id);
  }

  @Get('contact/:contact')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get rider by contact number' })
  @ApiResponse({ status: 200, description: 'Rider retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Rider not found' })
  async findByContact(@Param('contact') contact: string): Promise<RiderResponseDto> {
    return this.ridersService.findByContact(contact);
  }
}
