import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const documento = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('Sistema de Gestión de Cine')
      .setDescription('API REST para cine.')
      .setVersion('1.0.0')
      .addBearerAuth()
      .build(),
  );
  app.use(
    '/docs',
    apiReference({
      content: documento,
      theme: 'purple',
      title: 'API del Cine',
    }),
  );

  const puerto = Number(process.env.PORT ?? 3000);
  await app.listen(puerto);
}
await bootstrap();
