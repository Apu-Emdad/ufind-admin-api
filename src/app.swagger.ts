import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export const initSwagger = (app: INestApplication) => {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('MyBlog API')
    .addBearerAuth()
    .addGlobalParameters({
      in: 'header',
      required: true,
      name: 'accept-language',
      schema: {
        example: 'en',
      },
    })
    .setDescription(
      'Esta es una API Creada con NestJS con un CRUD básico para un Blog.',
    )
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/docs', app, document);
};
