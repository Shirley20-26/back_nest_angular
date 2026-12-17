import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseProvider } from './database.providers.js';
import { ConfigService } from '../config/config.service.js';
import { ConfigModule } from '../config/config.module.js';
import { entidades } from './entities.js';

@Module({
  imports: [
    // Conexión para @InjectRepository (users, persona), configurada aquí para no mezclar código en app.module.ts
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        host: config.get('HOST') || 'localhost',
        port: Number(config.get('PORT_DB')) || 5432,
        username: config.get('USERNAME') || 'root',
        password: config.get('PASSWORD') || 'prueba',
        database: config.get('DATABASE'),
        entities: entidades,
      }),
    }),
  ],
  providers: [...databaseProvider, ConfigService],
  exports: [...databaseProvider],
})
export class DatabaseModule {}
