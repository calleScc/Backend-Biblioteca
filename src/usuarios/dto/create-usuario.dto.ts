import { IsString, IsEmail, MinLength, IsIn, IsOptional } from 'class-validator';

export class CreateUsuarioDto {
  @IsString() nombre: string;
  @IsEmail() email: string;
  @MinLength(6) password: string;
  @IsOptional() @IsIn(['CLIENTE', 'ESTUDIANTE', 'PROFESOR', 'BIBLIOTECARIO', 'ADMINISTRADOR']) rol?: string;
}