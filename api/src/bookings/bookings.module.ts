import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
@Module({ controllers: [BookingsController], providers: [BookingsService, JwtAuthGuard, RolesGuard] })
export class BookingsModule {}
