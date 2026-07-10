import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMultaDto } from './dto/create-multa.dto';

@Injectable()
export class MultasService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateMultaDto) {
    return this.prisma.multa.create({ data: dto });
  }
  findAll() {
    return this.prisma.multa.findMany({ include: { usuario: true, prestamo: true } });
  }
  async findOne(id: number) {
    const multa = await this.prisma.multa.findUnique({ where: { id }, include: { usuario: true, prestamo: true } });
    if (!multa) throw new NotFoundException('Multa no encontrada');
    return multa;
  }
  async pagar(id: number) {
    await this.findOne(id);
    return this.prisma.multa.update({ where: { id }, data: { pagada: true } });
  }
  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.multa.delete({ where: { id } });
    return { mensaje: 'Multa eliminada' };
  }
}