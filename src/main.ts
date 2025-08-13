import { NestFactory } from '@nestjs/core';
import { initSwagger } from './app.swagger';
import { ConfigService } from '@nestjs/config';
import { SERVER_PORT } from './config/constants';
// import { ValidationPipe, VersioningType } from '@nestjs/common';
import { VersioningType } from '@nestjs/common';
import { urlencoded, json } from 'express';
import { bindFlmngr } from "@flmngr/flmngr-server-node-nest-express";

import { AppModule } from './app.module';

import { appDataSource } from './orm.config';
import { Environment } from './shared/enum/environment.enum';
import { AppClusterService } from './app.cluster.service';

async function bootstrap() {
  const app: any = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = parseInt(config.get(SERVER_PORT), 10) || 3000;
  app.setGlobalPrefix('admin/api');
  app.enableVersioning({ type: VersioningType.URI });

  if ([Environment.DEVELOPMENT, Environment.STAGING].includes(process.env.ENV as Environment)) {
    initSwagger(app);
  }

  bindFlmngr({
    app: app,
    urlFileManager: "/api/v1/storage",
    urlFiles: "/api/v1/storage/",
    dirFiles: "./storage"
  });

  await appDataSource.initialize();

  // app.useGlobalPipes(
  //   new ValidationPipe(),
  // );

  app.use(json({ limit: '15mb' }));
  app.use(urlencoded({ extended: true, limit: '15mb' }));
  app.enableCors({ origin: '*', credentials: true });
  await app.listen(port);
}

if ([Environment.STAGING, Environment.PRODUCTION].includes(process.env.ENV as Environment)) {
  AppClusterService.clusterize(bootstrap);
} else {
  bootstrap();
}

