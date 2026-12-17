import { IsInt, IsNotEmpty, IsOptional } from 'class-validator';

export class CreatePersonaDto {
  @IsNotEmpty()
  nombres: string;

  @IsNotEmpty()
  apellidos: string;

  // id del usuario al que pertenece la persona (opcional)
  @IsOptional()
  @IsInt()
  userId?: number;
}
