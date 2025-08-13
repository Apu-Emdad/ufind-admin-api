import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { VersioningType } from '@nestjs/common';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { appDataSource } from '../src/orm.config';

let app: INestApplication;
let authToken: string;

export const setupTestApp = async (): Promise<INestApplication> => {
  if (!appDataSource.isInitialized) {
    await appDataSource.initialize();
    console.log('Global: Data Source has been initialized!');
  }

  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleFixture.createNestApplication();
  app.setGlobalPrefix('admin/api');
  app.enableVersioning({ type: VersioningType.URI });
  await app.init();

  // Get Auth Token
  authToken = await getAuthToken(app);

  return app;
};

export const teardownTestApp = async (app: INestApplication) => {
  if (app) {
    await app.close();
  }

  if (appDataSource.isInitialized) {
    await appDataSource.destroy();
    console.log('Global: Data Source has been destroyed!');
  }
};


// Function to get authentication token
export const getAuthToken = async (app: INestApplication): Promise<string> => {
  const response = await request(app.getHttpServer())
    .post('/admin/api/v1/login') // Adjust the endpoint if needed
    .send({ username: 'tonmoy', password: '123456' }); // Use valid test credentials

  return response.body.data.token; // Adjust according to your API response structure
};

// Function to return the auth token
export const getToken = () => authToken;
