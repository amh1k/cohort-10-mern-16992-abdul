import { expect } from 'chai';
import request from 'supertest';
import { createApp } from '../src/app';

describe('createApp', () => {
  it('returns an express app that answers 404 for unknown routes', async () => {
    const res = await request(createApp()).get('/nope');
    expect(res.status).to.equal(404);
  });
});
