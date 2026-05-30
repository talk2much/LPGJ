/** @type {import('jest').Config} */
module.exports = {
  displayName: 'user-miniapp-e2e',
  testEnvironment: 'node',
  rootDir: '.',
  testMatch: ['<rootDir>/e2e/jest/**/*.test.cjs'],
  maxWorkers: 1,
}
