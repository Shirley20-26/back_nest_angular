import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS: permite que el frontend Angular (http://localhost:4200) llame a este backend
  app.enableCors({
    origin: ['http://localhost:4200', 'http://127.0.0.1:4200'],
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // class-validator: valida los DTO en todas las rutas
  app.useGlobalPipes(new ValidationPipe());

  // Swagger: documentación en http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('back_nest_angular')
    .setDescription('API de login con JWT y usuarios con TypeORM')
    .setVersion('1.0')
    .addTag('auth')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}

await bootstrap();
