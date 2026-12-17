# Clase 10 — Proyecto parte 4: patrón Repository y relación 1 a 1

## DBeaver (diapositivas 4 a 6)

Se instala DBeaver para ver las tablas: nueva conexión PostgreSQL → host `localhost`, puerto `5432`, base `back_nest_angular`, usuario y contraseña de tu Postgres. Los registros se agregan a mano en la pestaña **Datos** de la tabla y se guardan con **Save**.

## Recurso categoría (diapositivas 7 a 17)

1. `nest g res categoria` (REST API, CRUD = y). En el ZIP ya está creado en `src/categoria`.
2. `categoria.entity.ts`: `@Entity()` con `id`, `nombre` y `detalle`.
3. Migración: `npm run migration:generate -- ./src/migrations/categorias_table` y luego `npm run migration:run`.
4. `categoria.provider.ts`: provider `CATEGORIA_REPOSITORY` que inyecta `DATABASE_CONNECTION_POSTGRES` y devuelve `dataSource.getRepository(Categoria)`.
5. `categoria.service.ts`: `@Inject('CATEGORIA_REPOSITORY')` y `find()`.
6. `categoria.module.ts`: `imports: [DatabaseModule]` y `providers: [CategoriaService, ...categoriaProviders]`.
7. Errores que aparecen si falta algo: no resuelve `CATEGORIA_REPOSITORY` (falta el provider en el módulo) y no encuentra `DATABASE_CONNECTION_POSTGRES` (falta importar `DatabaseModule`).
8. `database.providers.ts`: el token se renombra a `DATABASE_CONNECTION_POSTGRES` y se agrega `entities`.
9. Prueba: `GET /categoria` devuelve `[]` y, al crear registros, los lista.

## Usuarios con @InjectRepository (diapositivas 18 a 23)

- `database.module.ts` agrega `TypeOrmModule.forRootAsync` (en vez de ponerlo en `app.module.ts`).
- `users.module.ts`: `TypeOrmModule.forFeature([User])`.
- `users.service.ts`: `@InjectRepository(User)` y `userRepository`.
- `users.controller.ts` mantiene `@UseGuards(JwtAuthGuard)` (se comenta solo para probar y luego se quita el comentario).

## Relación 1 a 1: persona y user (diapositivas 24 a 30)

- `persona.entity.ts`: `@OneToOne(() => User, (user) => user.persona)` + `@JoinColumn()` → crea `userId` en la tabla `persona`.
- `user.entity.ts`: `@OneToOne(() => Persona, (persona) => persona.user, { cascade: true })`.
- Error de la diapositiva 26: no encuentra el módulo de `User`; se corrige con la ruta de importación correcta (aquí se usa `../../users/entities/user.entity.js`).
- Si falla al correr la migración, se revierten con `npm run migration:revert` (una vez por migración) hasta quedar solo con la tabla `migrations`, y se vuelve a generar y correr. Si aún muestra error, se borran todas las migraciones y se genera una nueva que cree todas las tablas.
- Modelo final: `categoria(id, nombre, detalle)`, `persona(id, nombres, apellidos, userId)` y `user(id, name, email, password)`.

## Diferencias respecto a las diapositivas

- Proyecto ESM: no existe `__dirname`, por eso las entidades se listan en `src/database/entities.ts` en vez de usar `__dirname + '/../**/*.entity{.ts,.js}'`.
- Se usa `Relation<>` en las propiedades de relación para evitar el error de importación circular entre `User` y `Persona`.
- Carpetas: `src/categoria` y `src/persona` (no `src/modules/...`), igual que `src/users` y `src/auth`.
- `persona` trae un CRUD sencillo que no está en las diapositivas (ellas solo generan el recurso).
