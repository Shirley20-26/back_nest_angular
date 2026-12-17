import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service.js';
import { entidades } from './entities.js';

// Conexión a Postgres (la usan los repositorios por provider, ej. categoria.provider.ts)
export const databaseProvider = [
  {
    provide: 'DATABASE_CONNECTION_POSTGRES',
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        // Si no encuentra HOST escoge localhost, si no encuentra USERNAME escoge root
        host: config.get('HOST') || 'localhost',
        port: Number(config.get('PORT_DB')) || 5432,
        username: config.get('USERNAME') || 'root',
        password: config.get('PASSWORD') || 'prueba',
        database: config.get('DATABASE'),
        // Entidades que se van a cargar
        entities: entidades,
      });

      return dataSource.initialize();
    },
  },
];
