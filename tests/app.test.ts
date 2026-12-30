import { test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app';

test('GET / répond 200', async () => {
  const res = await request(app).get('/').expect(200);
  expect(res.text).toBe('Hello TypeScript + Express!');
});

test('GET /health répond 200 et ok', async () => {
  const res = await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200);
  expect(res.body).toEqual({ ok: true });
});
