import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('me') perfilPropio(@Req() req) { return this.usuariosService.findOne(req.user.sub); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Post() create(@Body() dto: CreateUsuarioDto) { return this.usuariosService.create(dto); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Get() findAll() { return this.usuariosService.findAll(); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.usuariosService.findOne(id); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUsuarioDto) { return this.usuariosService.update(id, dto); }

  @UseGuards(RolesGuard) @Roles('ADMINISTRADOR')
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.usuariosService.remove(id); }
}