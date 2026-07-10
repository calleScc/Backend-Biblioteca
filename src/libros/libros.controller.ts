import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { LibrosService } from './libros.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Post() create(@Body() dto: CreateLibroDto) { return this.librosService.create(dto); }

  @Get() findAll() { return this.librosService.findAll(); }

  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.librosService.findOne(id); }

  @UseGuards(RolesGuard) @Roles('BIBLIOTECARIO', 'ADMINISTRADOR')
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLibroDto) { return this.librosService.update(id, dto); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.librosService.remove(id); }
}