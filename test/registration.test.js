import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';

test('aceita a última vaga', async () => {
    const response = await request(createApp()).post('/api/registrations');

    assert.equal(response.status, 201);
    assert.equal(response.body.event.available, 0);
});

test('recusa a inscrição quando o evento está lotado', async () => {
    const app = createApp();
    await request(app).post('/api/registrations');
    const response = await request(app).post('/api/registrations');

    assert.equal(response.status, 409);
    assert.equal(response.body.error, 'EVENT_SOLD_OUT');
});

test('nunca ultrapassa a capacidade', async () => {
    const app = createApp();
    await request(app).post('/api/registrations');
    await request(app).post('/api/registrations');
    const response = await request(app).get('/api/event');

    assert.equal(response.body.registered, 100);
});
