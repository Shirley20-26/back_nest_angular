# Clase 10 — archivos para unir con clase-7-8-9-listo

Este ZIP trae **solo** lo de la Clase 10 (archivos nuevos y modificados). Las rutas son las mismas que en `clase-7-8-9-listo`.

## Cómo unirlo

1. Copia el contenido de la carpeta `clase-10` encima de `clase-7-8-9-listo` y elige **Reemplazar** si Windows pregunta.
2. En la terminal, dentro de `clase-7-8-9-listo`:

```bash
npm run migration:run
npm run start:dev
```

3. Prueba con `docs/rest/categoria.rest` y `docs/rest/auth.rest`.

No hace falta `npm install` nuevo: todos los paquetes ya están en el `package.json` anterior.

## Archivos NUEVOS

- `src/categoria/` (entidad, dto, provider, service, controller, module)
- `src/persona/` (entidad, dto, service, controller, module)
- `src/database/entities.ts`
- `src/migrations/1715857608424-categorias_table.ts`
- `src/migrations/1715858000000-persona_table.ts`
- `docs/clase-10.md`, `docs/rest/categoria.rest`

## Archivos MODIFICADOS (reemplazan a los anteriores)

- `src/app.module.ts` (agrega CategoriaModule y PersonaModule)
- `src/database/database.module.ts` (agrega TypeOrmModule.forRootAsync)
- `src/database/database.providers.ts` (token `DATABASE_CONNECTION_POSTGRES` y entidades)
- `src/users/users.module.ts`, `src/users/users.service.ts` (ahora con `@InjectRepository`)
- `src/users/entities/user.entity.ts` (relación 1 a 1 con persona)

## Borrados

Ninguno.
