// The only module allowed to read import.meta.env (Jest cannot parse import.meta).
// Jest maps this file to test/mocks/env.ts.
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api/v1';
