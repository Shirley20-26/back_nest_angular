import { DataSource } from 'typeorm';
import { Categoria } from './entities/categoria.entity.js';

// Provider del repositorio de Categoria (según la documentación de NestJS)
export const categoriaProviders = [
  {
    provide: 'CATEGORIA_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Categoria),
    inject: ['DATABASE_CONNECTION_POSTGRES'],
  },
];
