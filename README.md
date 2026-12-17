# Proyecto Nest + Angular — backend y frontend conectados

```
backend/    NestJS + PostgreSQL (clases 7, 8, 9, 10)  -> http://localhost:3000
frontend/   Angular 17 (clase 12)                      -> http://localhost:4200
```

## Pasos (abre dos terminales)

### Terminal 1 — backend

```bash
cd backend
npm install
```

1. Edita `.env.development` y escribe la contraseña de tu Postgres en `PASSWORD=''` (la base `back_nest_angular` ya debe existir).
2. Ejecuta:

```bash
npm run migration:run
npm run start:dev
```

Espera el mensaje `Nest application successfully started`.

### Terminal 2 — frontend

```bash
cd frontend
npm install -g @angular/cli@17
npm install
npm start
```

Abre `http://localhost:4200`.

## Probar que están conectados

1. Entra a **Registro** y crea un usuario (por ejemplo `prueba` / `rp@hm.com` / `123456`).
2. Te lleva a **Login**: inicia sesión con ese correo y contraseña.
3. Llegas a **Perfil** (ruta protegida): muestra tu correo e id que vienen del backend. La sesión dura 60 segundos (así lo define el backend) y luego te devuelve al login.

Para comprobar en la base: en pgAdmin, tabla `user`, debe aparecer el usuario con la contraseña encriptada.

## Los dos proyectos en GitHub

Según el cuaderno, el frontend va en un repositorio nuevo y el backend en el suyo. Desde cada carpeta:

```bash
git add .
git commit -m "mensaje"
git push origin main
```
