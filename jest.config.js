module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/test/**/*.spec.js', '**/test/**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/'],
  collectCoverage: false, // Disable coverage for faster tests
  verbose: true
};
