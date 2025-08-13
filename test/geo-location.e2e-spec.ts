import { INestApplication } from '@nestjs/common';
import request from 'supertest';

import { getToken, setupTestApp, teardownTestApp } from './setup';

describe('[Common] Admin Api (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await setupTestApp();
  });

  afterAll(async () => {
    await teardownTestApp(app);
  });

  it('/admin/api/v1/common/geo-province (GET)', async () => {
    const token = getToken();
    const response = await request(app.getHttpServer())
      .get('/admin/api/v1/common/geo-province')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.status).toBe(true);
    expect(response.body.statusCode).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);

    const data = response.body.data;

    // Loop through all data and validate the properties
    for (let i = 0; i < data.length; i++) {
      const province = data[i];
      expect(province).toEqual(
        expect.objectContaining({
          id: expect.any(Number), // Expecting a number for id
          name: expect.any(String), // Expecting a string for name
          latitude: null, // Latitude should be null
          longitude: null, // Longitude should be null
          translate_code: null, // translate_code should be null
        }),
      );
    }

    expect(data.length).toBeGreaterThan(0);
  });
});
