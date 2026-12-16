import { expect } from 'chai';
import request, { type Response } from 'supertest';
import { createApp } from '../src/app';

describe('createApp', () => {
  it('returns an express app that answers 404 for unknown routes', async () => {
    let res: Response;
    try {
      res = await request(createApp()).get('/nope');
    } catch (err) {
      throw new Error('Request to /nope failed', { cause: err });
    }
    expect(res.status).to.equal(404);
  });
});
