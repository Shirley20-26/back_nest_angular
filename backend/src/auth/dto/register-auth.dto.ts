import { IsNotEmpty } from 'class-validator';
import { LoginAuthDto } from './login-auth.dto.js';

// Hereda email y password de LoginAuthDto (herencia) y agrega name
export class RegisterAuthDto extends LoginAuthDto {
  @IsNotEmpty()
  name: string;
}
