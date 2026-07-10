import { IsInt, IsNumber, Min } from 'class-validator';

export class CreateMultaDto {
  @IsInt() prestamoId: number;
  @IsInt() usuarioId: number;
  @IsNumber() @Min(0) monto: number;
}