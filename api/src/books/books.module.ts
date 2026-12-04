import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Module({ providers: [BooksService, JwtAuthGuard, RolesGuard], controllers: [BooksController] })
export class BooksModule {}
