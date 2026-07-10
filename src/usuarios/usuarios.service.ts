import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  private sinPassword(usuario: any) {
    const { password, ...resto } = usuario;
    return resto;
  }

  async create(dto: CreateUsuarioDto) {
    const hash = await bcrypt.hash(dto.password, 10);
    const usuario = await this.prisma.usuario.create({
      data: { ...dto, password: hash, rol: (dto.rol as any) ?? 'CLIENTE' },
    });
    return this.sinPassword(usuario);
  }
  async findAll() {
    const usuarios = await this.prisma.usuario.findMany();
    return usuarios.map((u) => this.sinPassword(u));
  }
  async findOne(id: number) {
    const usuario = await this.prisma.usuario.findUnique({ where: { id } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');
    return this.sinPassword(usuario);
  }
  async update(id: number, dto: UpdateUsuarioDto) {
    await this.findOne(id);
    const data: any = { ...dto };
    if (dto.password) data.password = await bcrypt.hash(dto.password, 10);
    const usuario = await this.prisma.usuario.update({ where: { id }, data });
    return this.sinPassword(usuario);
  }
  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.usuario.delete({ where: { id } });
    return { mensaje: 'Usuario eliminado' };
  }
}