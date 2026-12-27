import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Devices (e2e)', () => {
  let app: INestApplication<App>;

  // start the whole app once, before the tests
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    // main.ts does not run in tests, so add the pipe again
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects a device without a name', async () => {
    await request(app.getHttpServer()).post('/devices').send({}).expect(400);
  });

  it('creates, reads and deletes a device', async () => {
    const server = app.getHttpServer();
    const name = `e2e-${Date.now()}`; // different every run

    const created = await request(server)
      .post('/devices')
      .send({ name })
      .expect(201);
    const id = (created.body as { id: number }).id;

    await request(server).get(`/devices/${id}`).expect(200);
    await request(server).delete(`/devices/${id}`).expect(204);
    // it is gone now
    await request(server).get(`/devices/${id}`).expect(404);
  });
});
