const { answerQuestion } = require('../../controller/question.controller');
const inferenceService = require('../../services/inference.service');

// Mock the inference service
jest.mock('../../services/inference.service', () => ({
  retrieveAndAnswer: jest.fn(),
}));

describe('Question Controller', () => {
  let req, res;

  beforeEach(() => {
    req = {
      body: {
        question: 'What is AI?',
        userId: 'user123',
      },
    };

    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
    };

    jest.clearAllMocks();
  });

  describe('answerQuestion', () => {
    test('should return answer from inference service', async () => {
      const mockAnswer = 'AI is Artificial Intelligence';
      inferenceService.retrieveAndAnswer.mockResolvedValue(mockAnswer);

      await answerQuestion(req, res);

      expect(inferenceService.retrieveAndAnswer).toHaveBeenCalledWith(
        'What is AI?',
        'user123'
      );
      expect(res.json).toHaveBeenCalledWith({
        question: 'What is AI?',
        answer: mockAnswer,
      });
    });

    test('should handle errors gracefully', async () => {
      const error = new Error('Service error');
      inferenceService.retrieveAndAnswer.mockRejectedValue(error);

      await answerQuestion(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'unable to process the question',
      });
    });

    test('should handle missing question', async () => {
      req.body = { userId: 'user123' };
      const mockAnswer = 'Default response';
      inferenceService.retrieveAndAnswer.mockResolvedValue(mockAnswer);

      await answerQuestion(req, res);

      expect(inferenceService.retrieveAndAnswer).toHaveBeenCalledWith(
        undefined,
        'user123'
      );
    });

    test('should handle missing userId', async () => {
      req.body = { question: 'What is AI?' };
      const mockAnswer = 'Answer without user context';
      inferenceService.retrieveAndAnswer.mockResolvedValue(mockAnswer);

      await answerQuestion(req, res);

      expect(inferenceService.retrieveAndAnswer).toHaveBeenCalledWith(
        'What is AI?',
        undefined
      );
    });
  });
});
