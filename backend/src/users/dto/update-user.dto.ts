import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

// Hereda los campos de CreateUserDto, todos opcionales
export class UpdateUserDto extends PartialType(CreateUserDto) {}
