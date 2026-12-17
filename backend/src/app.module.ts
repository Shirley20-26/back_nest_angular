import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ConfigModule } from './config/config.module.js';
import { CategoriaModule } from './categoria/categoria.module.js';
import { PersonaModule } from './persona/persona.module.js';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    UsersModule,
    AuthModule,
    CategoriaModule,
    PersonaModule,
  ],
})
export class AppModule {}
