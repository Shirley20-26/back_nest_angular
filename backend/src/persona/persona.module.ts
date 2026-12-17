import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonaService } from './persona.service.js';
import { PersonaController } from './persona.controller.js';
import { Persona } from './entities/persona.entity.js';
import { User } from '../users/entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Persona, User])],
  controllers: [PersonaController],
  providers: [PersonaService],
})
export class PersonaModule {}
