# Comandos de Git

Rama: **main** (no master). Repositorio: `https://github.com/shirleyreyes110298-droid/repositorio-nestjs-angular.git`

## Configurar identidad (una sola vez por computadora)

```bash
git config user.name "SHIRLEY"
git config user.email "ser.rodriguez@yavirac.edu.ec"
```

## Primera vez

```bash
git init
git remote add origin https://github.com/shirleyreyes110298-droid/repositorio-nestjs-angular.git
git remote -v
git branch -M main
```

## Los 3 comandos que se repiten siempre

```bash
git add .
git commit -m "descripción de los cambios"
git push origin main
```

## Clonar el proyecto en otra computadora

```bash
git clone https://github.com/shirleyreyes110298-droid/repositorio-nestjs-angular.git .
npm install
```

## Notas

- `.gitignore` evita subir `node_modules`, `dist` y los archivos `.env.development` / `.env.production` (tienen contraseñas). `.env.example` sí se sube.
- Si el push da error 403, la computadora tiene guardada otra cuenta de GitHub: cierra esa sesión en el administrador de credenciales de Windows e inicia con la cuenta del repositorio.
- Antes de subir, revisa con `git status`.
