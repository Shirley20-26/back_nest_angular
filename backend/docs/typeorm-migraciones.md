# TypeORM, variables de entorno y migraciones (Clases 8 y 9)

## Clase 8: conexión a Postgres

```bash
npm install typeorm @nestjs/typeorm pg
npm install @nestjs/swagger
```

- `src/database/database.module.ts` y `database.providers.ts` crean la conexión `DATABASE_CONNECTION`.
- La base de datos `back_nest_angular` se crea antes en pgAdmin; si no existe, la app muestra el error de conexión.
- `UsersService` usa esa conexión (`getRepository(User)`) y guarda en Postgres, no en un arreglo.

## Clase 8 y 9: variables de entorno

- `.env.development` y `.env.production` en la raíz (no se suben a GitHub).
- `src/config/config.service.ts` lee `NODE_ENV` (por defecto `development`) y carga el archivo `.env.<NODE_ENV>` con `dotenv`. Si el archivo no existe, muestra el mensaje y hace `process.exit(0)`.
- `start:dev` usa `npx cross-env NODE_ENV=development nest start --watch`.
- En `database.providers.ts`: `config.get('HOST') || 'localhost'`, `config.get('USERNAME') || 'root'`, `config.get('PASSWORD') || 'prueba'`, `config.get('PORT_DB')`.
- El secreto del JWT sale de `SECRET_JWT`.

## Clase 9: migraciones

`typeorm.config.ts` (raíz) indica las entidades (`src/**/*.entity.ts`) y la carpeta de migraciones (`src/migrations`).

```bash
# generar una migración a partir de los cambios en las entidades
npm run migration:generate -- ./src/migrations/nombre_migracion

# ejecutar las migraciones pendientes
npm run migration:run

# revertir la última migración ejecutada
npm run migration:revert
```

- Cada migración tiene `up` (ejecuta: crea o asigna) y `down` (revierte: elimina o quita).
- Postgres crea además la tabla `migrations`, que registra las migraciones ejecutadas.
- Si no hay cambios en la entidad, TypeORM no genera la migración.
- Cada `migration:revert` deshace una migración; cuando no queda ninguna, avisa que no hay nada que revertir.
