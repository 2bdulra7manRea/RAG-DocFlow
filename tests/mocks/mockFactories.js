// Test utilities and mock factories
const createMockRequest = (overrides = {}) => {
  return {
    file: null,
    body: {},
    params: {},
    query: {},
    headers: {},
    ...overrides,
  };
};

const createMockResponse = () => {
  return {
    json: jest.fn().mockReturnThis(),
    status: jest.fn().mockReturnThis(),
    send: jest.fn().mockReturnThis(),
    setHeader: jest.fn().mockReturnThis(),
  };
};

const createMockFile = (overrides = {}) => {
  return {
    filename: 'test-file.pdf',
    originalname: 'test-file.pdf',
    path: 'test/path/test-file.pdf',
    mimetype: 'application/pdf',
    size: 2048,
    ...overrides,
  };
};

const createMockPoint = (overrides = {}) => {
  return {
    id: 1,
    vector: [0.1, 0.2, 0.3],
    payload: { text: 'sample text' },
    ...overrides,
  };
};

module.exports = {
  createMockRequest,
  createMockResponse,
  createMockFile,
  createMockPoint,
};
