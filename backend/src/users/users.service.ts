import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import bcrypt from 'bcryptjs';
import { User } from './entities/user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {
  // Patrón Repository: se inyecta el repositorio de la entidad User
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  // Quita el password antes de devolver un usuario al cliente
  private sinPassword(user: User) {
    const { password, ...resto } = user;
    return resto;
  }

  async create(dto: CreateUserDto) {
    const existe = await this.userRepository.findOneBy({ email: dto.email });
    if (existe) {
      throw new ConflictException('Ya existe un usuario con ese email');
    }
    const passwordEncriptado = await bcrypt.hash(dto.password, 10);
    const user = await this.userRepository.save(
      this.userRepository.create({ ...dto, password: passwordEncriptado }),
    );
    return this.sinPassword(user);
  }

  async findAll() {
    const users = await this.userRepository.find();
    return users.map((u) => this.sinPassword(u));
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario ${id} no existe`);
    }
    return this.sinPassword(user);
  }

  // Lo usa AuthService para validar el login (devuelve el password encriptado)
  findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email });
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario ${id} no existe`);
    }
    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }
    const actualizado = await this.userRepository.save({ ...user, ...dto });
    return this.sinPassword(actualizado as User);
  }

  async remove(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario ${id} no existe`);
    }
    await this.userRepository.remove(user);
    return { mensaje: `Usuario ${id} eliminado` };
  }
}
