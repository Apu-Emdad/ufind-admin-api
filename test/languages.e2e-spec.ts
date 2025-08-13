import { INestApplication } from '@nestjs/common';
import request from 'supertest';

import { setupTestApp, teardownTestApp } from './setup';

describe('Languages (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await setupTestApp();
  });

  afterAll(async () => {
    await teardownTestApp(app);
  });


  it('/admin/api/v1/languages (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/admin/api/v1/languages')
      .expect(200);

    expect(response.body).toEqual({
      status: true,
      statusCode: 200,
      total_count: 0,
      message: null,
      translate_code: null,
      data: [
        { code: 'en', name: 'English', is_default: true },
        { code: 'si', name: 'Sinhala, Sinhalese', is_default: false },
        { code: 'ta', name: 'Tamil', is_default: false },
      ],
    });
  });


});
