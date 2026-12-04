import { Module } from '@nestjs/common';
import { GenresService } from './genres.service';
import { GenresController } from './genres.controller';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Module({ providers: [GenresService, JwtAuthGuard, RolesGuard], controllers: [GenresController] })
export class GenresModule {}
