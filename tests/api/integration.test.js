const request = require('supertest');
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure test upload directory exists
const testUploadDir = path.join(__dirname, '../../tests/uploads');
if (!fs.existsSync(testUploadDir)) {
  fs.mkdirSync(testUploadDir, { recursive: true });
}

// Create a test app instance
const createTestApp = () => {
  const app = express();
  app.use(express.json());

  // Mock controllers
  const { uploadDocument } = require('../../controller/document.controller');
  const { answerQuestion } = require('../../controller/question.controller');

  // Setup multer for file uploads with memory storage for tests
  const storage = multer.memoryStorage();

  const upload = multer({
    storage,
    limits: {
      fileSize: 14 * 1024 * 1024,
    },
  });

  app.post('/new/document', upload.single('document'), uploadDocument);
  app.post('/question', answerQuestion);

  return app;
};

// Mock the fileEvent to prevent actual file processing
jest.mock('../../helpers/event/fileEvent', () => ({
  emit: jest.fn(),
  on: jest.fn(),
}));

jest.mock('../../services/inference.service', () => ({
  retrieveAndAnswer: jest.fn().mockResolvedValue('Test answer from service'),
}));

describe('API Integration Tests', () => {
  let app;

  beforeEach(() => {
    app = createTestApp();
  });

  describe('POST /new/document', () => {
    test('should upload document successfully', async () => {
      const response = await request(app)
        .post('/new/document')
        .field('name', 'test')
        .attach('document', Buffer.from('test content'), 'test.pdf');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('uploaded file');
    });

    test('should handle missing file', async () => {
      const response = await request(app).post('/new/document');

      expect(response.status).toBe(200);
      expect(response.body.file).toBeUndefined();
    });

    test('should handle file with correct metadata', async () => {
      const response = await request(app)
        .post('/new/document')
        .attach('document', Buffer.from('test content'), 'document.pdf');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'uploaded file');
    });
  });

  describe('POST /question', () => {
    test('should answer question successfully', async () => {
      const response = await request(app)
        .post('/question')
        .send({
          question: 'What is machine learning?',
          userId: 'user123',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('question');
      expect(response.body).toHaveProperty('answer');
      expect(response.body.question).toBe('What is machine learning?');
    });

    test('should handle missing question field', async () => {
      const response = await request(app)
        .post('/question')
        .send({
          userId: 'user123',
        });

      expect(response.status).toBe(200);
    });

    test('should return error for service failures', async () => {
      const inferenceService = require('../../services/inference.service');
      inferenceService.retrieveAndAnswer.mockRejectedValueOnce(
        new Error('Service unavailable')
      );

      const response = await request(app)
        .post('/question')
        .send({
          question: 'Test question',
          userId: 'user123',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    test('should handle empty request body', async () => {
      const response = await request(app)
        .post('/question')
        .send({});

      expect(response.status).toEqual(
        expect.stringMatching(/^(200|400)$/) ? 200 : 400
      );
    });

    test('should accept JSON request', async () => {
      const response = await request(app)
        .post('/question')
        .set('Content-Type', 'application/json')
        .send({
          question: 'JSON test question',
          userId: 'user456',
        });

      expect(response.status).toBe(200);
      expect(response.body.question).toBe('JSON test question');
    });
  });

  describe('Route Error Handling', () => {
    test('should handle 404 for undefined routes', async () => {
      const response = await request(app).get('/nonexistent');

      expect(response.status).toBe(404);
    });

    test('should handle invalid methods', async () => {
      const response = await request(app).get('/question');

      expect(response.status).toBe(404);
    });
  });
});
