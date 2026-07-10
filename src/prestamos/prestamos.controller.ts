import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PrestamosService } from './prestamos.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamosService: PrestamosService) {}

  @Post() create(@Body() dto: CreatePrestamoDto) { return this.prestamosService.create(dto); }

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Get() findAll() { return this.prestamosService.findAll(); }

  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.prestamosService.findOne(id); }

  @Patch(':id/devolver') devolver(@Param('id', ParseIntPipe) id: number) { return this.prestamosService.devolver(id); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.prestamosService.remove(id); }
}