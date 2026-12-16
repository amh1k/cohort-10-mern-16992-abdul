/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src', '<rootDir>/test'],
  transform: {
    '^.+\\.(t|j)sx?$': [
      '@swc/jest',
      {
        jsc: {
          parser: { syntax: 'typescript', tsx: true },
          transform: { react: { runtime: 'automatic' } },
        },
        module: { type: 'commonjs' },
      },
    ],
  },
  setupFilesAfterEnv: ['<rootDir>/test/setupTests.ts'],
  moduleNameMapper: {
    '(.*)/config/env$': '<rootDir>/test/mocks/env.ts',
    '\\.(css)$': '<rootDir>/test/mocks/style.ts',
    '^axios$': 'axios/dist/node/axios.cjs',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/main.tsx',
    '!src/**/*.d.ts',
    '!src/config/env.ts',
  ],
  coverageReporters: ['text', 'lcov'],
  coverageThreshold: { global: { lines: 70 } },
};
