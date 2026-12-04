import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime); const endTime = new Date(dto.endTime);
    if (endTime <= startTime || startTime <= new Date()) throw new BadRequestException('Booking must have a future start time and end after it starts');
    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space) throw new NotFoundException('Space not found');
    const conflict = await this.prisma.booking.findFirst({ where: { spaceId: dto.spaceId, status: 'CONFIRMED', startTime: { lt: endTime }, endTime: { gt: startTime } } });
    if (conflict) throw new ConflictException('This space is already booked for the selected time');
    return this.prisma.booking.create({ data: { userId, spaceId: dto.spaceId, startTime, endTime }, include: { space: true } });
  }
  findSpaces() { return this.prisma.space.findMany({ orderBy: { name: 'asc' } }); }
  findAll() { return this.prisma.booking.findMany({ include: { user: { select: { id: true, name: true, email: true } }, space: true }, orderBy: { startTime: 'asc' } }); }
}
