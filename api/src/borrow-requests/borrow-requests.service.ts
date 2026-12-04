import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '../generated/prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const dueDate = new Date(dto.dueDate);
    if (dueDate <= new Date()) throw new BadRequestException('Due date must be in the future');
    const uniqueIds = [...new Set(dto.bookIds)];
    const books = await this.prisma.book.findMany({ where: { id: { in: uniqueIds } }, select: { id: true } });
    if (books.length !== uniqueIds.length) throw new NotFoundException('One or more books were not found');
    return this.prisma.$transaction(uniqueIds.map((bookId) => this.prisma.borrowRequest.create({ data: { userId, bookId, dueDate }, include: { book: true } })));
  }
  findAll() { return this.prisma.borrowRequest.findMany({ include: { user: { select: { id: true, name: true, email: true } }, book: true }, orderBy: { requestDate: 'desc' } }); }
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Borrow request not found');
    const returning = dto.status === BorrowStatus.RETURNED;
    if (returning && !dto.returnDate) throw new BadRequestException('returnDate is required when marking a book as returned');
    const returnDate = returning ? new Date(dto.returnDate!) : undefined;
    const fineAmount = returning ? calculateFine(existing.dueDate, returnDate!, Number(process.env.FINE_RATE_PER_DAY ?? 10)) : Number(existing.fineAmount);
    return this.prisma.borrowRequest.update({ where: { id }, data: { status: dto.status, ...(returnDate ? { returnDate, fineAmount } : {}) }, include: { user: { select: { id: true, name: true, email: true } }, book: true } });
  }
}
