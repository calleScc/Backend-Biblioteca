import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';

const DIAS_PRESTAMO = 7;
const MONTO_MULTA_POR_DIA = 1.0;

@Injectable()
export class PrestamosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePrestamoDto) {
    const usuario = await this.prisma.usuario.findUnique({ where: { id: dto.usuarioId } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    const libro = await this.prisma.libro.findUnique({ where: { id: dto.libroId } });
    if (!libro) throw new NotFoundException('Libro no encontrado');
    if (libro.stock < 1) throw new BadRequestException('No hay ejemplares disponibles de este libro');

    let descuento = 0;
    if (usuario.rol === 'ESTUDIANTE') descuento = 0.5;
    if (usuario.rol === 'PROFESOR') descuento = 1.0;

    const [prestamo] = await this.prisma.$transaction([
      this.prisma.prestamo.create({
        data: { usuarioId: dto.usuarioId, libroId: dto.libroId, descuentoAplicado: descuento },
      }),
      this.prisma.libro.update({
        where: { id: dto.libroId },
        data: { stock: { decrement: 1 }, disponible: libro.stock - 1 > 0 },
      }),
    ]);
    return prestamo;
  }

  findAll() {
    return this.prisma.prestamo.findMany({ include: { usuario: true, libro: true, multa: true } });
  }

  async findOne(id: number) {
    const prestamo = await this.prisma.prestamo.findUnique({
      where: { id }, include: { usuario: true, libro: true, multa: true },
    });
    if (!prestamo) throw new NotFoundException('Préstamo no encontrado');
    return prestamo;
  }

  async devolver(id: number) {
    const prestamo = await this.findOne(id);
    if (prestamo.estado === 'DEVUELTO') throw new BadRequestException('Este préstamo ya fue devuelto');

    const ahora = new Date();
    const fechaLimite = new Date(prestamo.fechaPrestamo);
    fechaLimite.setDate(fechaLimite.getDate() + DIAS_PRESTAMO);
    const diasAtraso = Math.max(0, Math.ceil((ahora.getTime() - fechaLimite.getTime()) / (1000 * 60 * 60 * 24)));

    const operaciones: any[] = [
      this.prisma.prestamo.update({ where: { id }, data: { estado: 'DEVUELTO', fechaDevolucion: ahora } }),
      this.prisma.libro.update({ where: { id: prestamo.libroId }, data: { stock: { increment: 1 }, disponible: true } }),
    ];
    if (diasAtraso > 0) {
      operaciones.push(this.prisma.multa.create({
        data: { prestamoId: id, usuarioId: prestamo.usuarioId, monto: diasAtraso * MONTO_MULTA_POR_DIA },
      }));
    }
    await this.prisma.$transaction(operaciones);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.prestamo.delete({ where: { id } });
    return { mensaje: 'Préstamo eliminado' };
  }
}