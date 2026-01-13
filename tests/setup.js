// Test setup file
beforeAll(() => {
  // Setup any global test configuration
  process.env.NODE_ENV = 'test';
});

afterEach(() => {
  // Clean up after each test
  jest.clearAllMocks();
});
