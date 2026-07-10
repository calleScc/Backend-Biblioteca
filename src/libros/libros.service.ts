import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';

@Injectable()
export class LibrosService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateLibroDto) {
    return this.prisma.libro.create({ data: dto });
  }
  findAll() {
    return this.prisma.libro.findMany();
  }
  async findOne(id: number) {
    const libro = await this.prisma.libro.findUnique({ where: { id } });
    if (!libro) throw new NotFoundException('Libro no encontrado');
    return libro;
  }
  async update(id: number, dto: UpdateLibroDto) {
    await this.findOne(id);
    return this.prisma.libro.update({ where: { id }, data: dto });
  }
  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.libro.delete({ where: { id } });
    return { mensaje: 'Libro eliminado' };
  }
}