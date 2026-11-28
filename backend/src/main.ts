import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    abortOnError: false,
  });
  const config = app.get(ConfigService);
  Logger.log('Conexión a PostgreSQL establecida.', 'Database');
  app.enableShutdownHooks();
  app.enableCors({
    origin: config.get<string>('FRONTEND_ORIGIN', 'http://localhost:5173'),
  });
  const swaggerConfig = new DocumentBuilder()
    .setTitle('MiniAula API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('api/docs', app, () =>
    SwaggerModule.createDocument(app, swaggerConfig),
  );

  try {
    await app.listen(config.get<number>('PORT', 3000));
  } catch (error) {
    await app.close();
    throw error;
  }
}
void bootstrap().catch(async (error: unknown) => {
  Logger.error(
    error instanceof Error ? error.message : String(error),
    'Bootstrap',
  );
  process.exitCode = 1;
});
