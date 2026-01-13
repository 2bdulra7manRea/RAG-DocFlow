const fs = require('fs');
const { processDocument } = require('../../services/document.service');
const fileEvent = require('../../helpers/event/fileEvent');
const logApplication = require('../../helpers/log/log.sevice');

// Mock dependencies
jest.mock('fs');
jest.mock('../../helpers/event/fileEvent', () => ({
  on: jest.fn(),
}));
jest.mock('../../helpers/log/log.sevice', () => ({
  info: jest.fn(),
  warn: jest.fn(),
}));
jest.mock('../../helpers/configs', () => ({
  openAiProvider: {
    embedText: jest.fn().mockResolvedValue([[0.1, 0.2], [0.3, 0.4]]),
  },
  qdrantVectorDatabaseService: {
    insert: jest.fn().mockResolvedValue({}),
  },
}));
jest.mock('pdf-parse');

describe('Document Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('processDocument', () => {
    test('should process document correctly', () => {
      const mockStream = {
        on: jest.fn(),
      };

      fs.createReadStream.mockReturnValue(mockStream);

      processDocument('helpers/upload', 'test-document.pdf');

      expect(fs.createReadStream).toHaveBeenCalledWith(
        'helpers/upload/test-document.pdf'
      );
      expect(mockStream.on).toHaveBeenCalledWith(
        'data',
        expect.any(Function)
      );
      expect(mockStream.on).toHaveBeenCalledWith(
        'end',
        expect.any(Function)
      );
      expect(mockStream.on).toHaveBeenCalledWith(
        'error',
        expect.any(Function)
      );
    });

    test('should handle file read errors', () => {
      const mockStream = {
        on: jest.fn(),
      };

      fs.createReadStream.mockReturnValue(mockStream);

      processDocument('helpers/upload', 'test-document.pdf');

      // Get the error handler function
      const errorHandler = mockStream.on.mock.calls.find(
        (call) => call[0] === 'error'
      )[1];

      const error = new Error('Read error');
      errorHandler(error);

      expect(logApplication.info).toHaveBeenCalledWith('error happend');
    });
  });
});
