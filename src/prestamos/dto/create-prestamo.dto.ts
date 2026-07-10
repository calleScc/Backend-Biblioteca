import { IsInt } from 'class-validator';

export class CreatePrestamoDto {
  @IsInt() usuarioId: number;
  @IsInt() libroId: number;
}