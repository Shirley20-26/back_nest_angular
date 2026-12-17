# Backend — back_nest_angular (clases 7, 8, 9 y 10)

NestJS (ESM) con login JWT + Passport, TypeORM + PostgreSQL, variables de entorno, migraciones, categorías y personas.

## Requisitos

- Node.js 20 o superior
- PostgreSQL con la base `back_nest_angular` ya creada
- VS Code con la extensión **REST Client**

## Levantar el backend

```bash
npm install
```

1. Abre `.env.development` y escribe tu contraseña de Postgres en `PASSWORD=''`. Si tu base tiene otro nombre, cambia `DATABASE`.
2. Crea las tablas (user, categoria, persona):

```bash
npm run migration:run
```

3. Inicia el servidor:

```bash
npm run start:dev
```

Debe aparecer `Nest application successfully started`. API en `http://localhost:3000` y Swagger en `http://localhost:3000/api`.

## Rutas

| Ruta | Método | Token |
|---|---|---|
| `/auth/register` | POST | no |
| `/auth/login` | POST | no (devuelve `access_token`, vale 60 s) |
| `/auth/profile` | GET | sí |
| `/users` | CRUD | sí |
| `/categoria` | CRUD | no |
| `/persona` | CRUD | no |

CORS está habilitado para `http://localhost:4200` (el frontend).

## Probar sin el frontend

Abre `docs/rest/auth.rest` y `docs/rest/categoria.rest` y haz clic en **Send Request**.

## Migraciones

```bash
npm run migration:generate -- ./src/migrations/nombre   # generar a partir de las entidades
npm run migration:run                                   # ejecutar
npm run migration:revert                                # revertir la última
```

## Subir a GitHub

```bash
git add .
git commit -m "backend clases 7 a 10"
git push origin main
```

`.env.development` y `.env.production` no se suben (están en `.gitignore`).
