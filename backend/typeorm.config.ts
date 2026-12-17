import { config } from 'dotenv';
import { DataSource } from 'typeorm';

// Misma lógica que config.service.ts: NODE_ENV decide qué archivo .env se carga
const env = process.env.NODE_ENV || 'development';

config({
  override: true,
  path: `.env.${env}`,
  debug: true, // para validar que se está modificando
});

// DataSource que usa el CLI de TypeORM para generar y correr migraciones
export default new DataSource({
  type: 'postgres',
  host: process.env.HOST || 'localhost',
  port: Number(process.env.PORT_DB || process.env.PORT) || 5432,
  username: process.env.USERNAME,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
});
