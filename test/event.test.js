import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';

test('consulta o evento', async () => {
    const response = await request(createApp()).get('/api/event');

    assert.equal(response.status, 200);
    assert.equal(response.body.capacity, 100);
});

test('registra uma inscrição', async () => {
    const response = await request(createApp()).post('/api/registrations');

    assert.equal(response.status, 201);
});

test('atualiza o total de inscrições', async () => {
    const app = createApp();
    await request(app).post('/api/registrations');
    const response = await request(app).get('/api/event');

    assert.equal(response.body.registered, 100);
});
