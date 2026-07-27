module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  collectCoverage: true,
  coverageDirectory: '../coverage',
  collectCoverageFrom: ['**/*.{ts,js}', '!**/*.module.ts', '!**/main.ts'],
};
