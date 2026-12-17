# Autenticación con JWT y Passport (Clase 7)

Proyecto: `back_nest_angular` — Profesor: RPaezA — Materia: Backend con NestJS

## Paquetes

```bash
npm i @nestjs/jwt @nestjs/passport passport passport-jwt bcryptjs
npm i --save-dev @types/passport-jwt
npm i class-validator class-transformer @nestjs/mapped-types
```

Se usa **bcryptjs** (no bcrypt) porque bcrypt falla en Windows.

## Estructura final

```
src/
  auth/
    dto/ (login-auth.dto.ts, register-auth.dto.ts)
    interfaces/user.interface.ts
    strategies/jwt.strategy.ts
    auth.controller.ts  auth.service.ts  auth.module.ts
    jwt-auth.guard.ts   constants.ts
  users/
    dto/  entities/user.entity.ts
    users.controller.ts  users.service.ts  users.module.ts
  database/  config/  migrations/
```

Los imports locales llevan `.js` al final porque el proyecto usa ESM.

## DTOs y validación

- `LoginAuthDto`: `email` (@IsEmail, @IsNotEmpty) y `password` (@MinLength(6), @MaxLength(25), @IsNotEmpty).
- `RegisterAuthDto` hereda de `LoginAuthDto` y agrega `name`.
- En `main.ts`: `app.useGlobalPipes(new ValidationPipe())`.

## Login y token (diapositivas 35 a 46)

1. `auth.controller.ts`: `@Post('login')` recibe `@Body() credenciales: LoginAuthDto` y llama a `authService.login`.
2. `auth.service.ts`: inyecta `JwtService`, valida el usuario contra la BDD y firma el token con payload `{ email, id }`.
3. `auth.module.ts`: `JwtModule` con el secreto de `SECRET_JWT` y `expiresIn: '60s'`.
4. Un token tiene 3 partes separadas por punto: algoritmo (rojo), payload (lila) y firma (cian). Se verifica en https://jwt.io; el payload muestra `email`, `id`, `iat` y `exp`.
5. Login sin datos → `400 Bad Request` con los mensajes de validación (diapositiva 44).

## Guards (diapositivas 47 a 52)

- `jwt.strategy.ts`: hereda de `PassportStrategy(Strategy)`. Usa `ExtractJwt.fromAuthHeaderAsBearerToken()`, `ignoreExpiration: false` y el **mismo secreto** del módulo. `validate` retorna `{ email, id }`.
- Se registra en `auth.module.ts` como provider.
- `jwt-auth.guard.ts`: `class JwtAuthGuard extends AuthGuard('jwt')`.
- `users.controller.ts`: `@UseGuards(JwtAuthGuard)` sobre la clase protege todas las rutas.
- Sin token → `401 Unauthorized`. Con `Authorization: Bearer <token>` → lista de usuarios.

## Pruebas

Archivo `docs/rest/auth.rest` con la extensión REST Client de VS Code (clic en "Send Request").
También se puede probar en Swagger: http://localhost:3000/api

## Subir a GitHub (diapositiva 54)

Ver `docs/comandos-git.md`.
