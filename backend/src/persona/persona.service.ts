import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from './entities/persona.entity.js';
import { User } from '../users/entities/user.entity.js';
import { CreatePersonaDto } from './dto/create-persona.dto.js';
import { UpdatePersonaDto } from './dto/update-persona.dto.js';

// Campos que se devuelven del usuario relacionado (nunca el password)
const seleccion = {
  id: true,
  nombres: true,
  apellidos: true,
  user: { id: true, name: true, email: true },
};

@Injectable()
export class PersonaService {
  constructor(
    @InjectRepository(Persona) private readonly personaRepository: Repository<Persona>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreatePersonaDto) {
    const persona = this.personaRepository.create({
      nombres: dto.nombres,
      apellidos: dto.apellidos,
    });
    if (dto.userId) {
      const user = await this.userRepository.findOneBy({ id: dto.userId });
      if (!user) {
        throw new NotFoundException(`Usuario ${dto.userId} no existe`);
      }
      persona.user = user;
    }
    const guardada = await this.personaRepository.save(persona);
    return this.findOne(guardada.id);
  }

  findAll() {
    return this.personaRepository.find({ relations: { user: true }, select: seleccion });
  }

  async findOne(id: number) {
    const persona = await this.personaRepository.findOne({
      where: { id },
      relations: { user: true },
      select: seleccion,
    });
    if (!persona) {
      throw new NotFoundException(`Persona ${id} no existe`);
    }
    return persona;
  }

  async update(id: number, dto: UpdatePersonaDto) {
    await this.findOne(id);
    const { userId, ...datos } = dto;
    await this.personaRepository.update(id, datos);
    if (userId) {
      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw new NotFoundException(`Usuario ${userId} no existe`);
      }
      await this.personaRepository.save({ id, user });
    }
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.personaRepository.delete(id);
    return { mensaje: `Persona ${id} eliminada` };
  }
}
