import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Module({ controllers: [UsersController], providers: [JwtAuthGuard] })
export class UsersModule {}
