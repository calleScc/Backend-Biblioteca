import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { MultasService } from './multas.service';
import { CreateMultaDto } from './dto/create-multa.dto';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('multas')
export class MultasController {
  constructor(private readonly multasService: MultasService) {}

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Post() create(@Body() dto: CreateMultaDto) { return this.multasService.create(dto); }

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Get() findAll() { return this.multasService.findAll(); }

  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.multasService.findOne(id); }

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Patch(':id/pagar') pagar(@Param('id', ParseIntPipe) id: number) { return this.multasService.pagar(id); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.multasService.remove(id); }
}