import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
type AuthRequest = Request & { user: { id: number } };
@Controller('bookings') @UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly service: BookingsService) {}
  @Get('spaces') findSpaces() { return this.service.findSpaces(); }
  @Post() create(@Req() req: AuthRequest, @Body() dto: CreateBookingDto) { return this.service.create(req.user.id, dto); }
  @Get() @UseGuards(RolesGuard) @Roles('LIBRARIAN') findAll() { return this.service.findAll(); }
}
