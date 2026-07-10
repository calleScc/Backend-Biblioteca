import { IsString, IsInt, IsOptional, Min } from 'class-validator';

export class CreateLibroDto {
  @IsString() titulo: string;
  @IsString() autor: string;
  @IsString() isbn: string;
  @IsOptional() @IsInt() @Min(0) stock?: number;
}