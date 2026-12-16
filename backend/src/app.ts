import express, { type Express } from 'express';

/**
 * Builds the Express application without binding a port,
 * so tests can drive it through supertest.
 */
export function createApp(): Express {
  const app = express();
  app.use(express.json());
  return app;
}
