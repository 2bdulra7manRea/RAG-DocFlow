const QdrantVectorDatabaseService = require('../../services/qdrant.service');
const { QdrantClient } = require('@qdrant/qdrant-js');

// Mock the QdrantClient
jest.mock('@qdrant/qdrant-js', () => ({
  QdrantClient: jest.fn(),
}));

describe('Qdrant Vector Database Service', () => {
  let service;
  let mockClient;

  beforeEach(() => {
    mockClient = {
      createCollection: jest.fn().mockResolvedValue({}),
      collectionExists: jest.fn().mockResolvedValue(true),
      upsert: jest.fn().mockResolvedValue({ status: 'completed' }),
      query: jest.fn().mockResolvedValue([]),
    };

    QdrantClient.mockImplementation(() => mockClient);
    service = new QdrantVectorDatabaseService('localhost', 6333);
  });

  describe('constructor', () => {
    test('should initialize with host and port', () => {
      expect(service.host).toBe('localhost');
      expect(service.port).toBe(6333);
      expect(service.client).toBeDefined();
    });

    test('should create QdrantClient with correct parameters', () => {
      expect(QdrantClient).toHaveBeenCalledWith({
        host: 'localhost',
        port: 6333,
      });
    });
  });

  describe('createCollection', () => {
    test('should create collection with correct parameters', async () => {
      await service.createCollection('documents', 1536);

      expect(mockClient.createCollection).toHaveBeenCalledWith('documents', {
        vectors: { size: 1536, distance: 'Dot' },
      });
    });

    test('should throw error if client is not defined', async () => {
      service.client = null;

      await expect(service.createCollection('documents', 1536)).rejects.toThrow(
        'Client is not defined'
      );
    });
  });

  describe('insert', () => {
    test('should insert points into collection', async () => {
      const points = [
        { id: 1, vector: [0.1, 0.2], payload: { text: 'hello' } },
      ];

      const result = await service.insert('documents', points);

      expect(mockClient.collectionExists).toHaveBeenCalledWith('documents');
      expect(mockClient.upsert).toHaveBeenCalledWith('documents', {
        wait: true,
        points: points,
      });
      expect(result.status).toBe('completed');
    });

    test('should throw error if collection does not exist', async () => {
      mockClient.collectionExists.mockResolvedValue(false);

      await expect(
        service.insert('nonexistent', [])
      ).rejects.toThrow('collection is not found!');
    });

    test('should throw error if upserting is not completed', async () => {
      mockClient.upsert.mockResolvedValue({ status: 'failed' });

      await expect(
        service.insert('documents', [])
      ).rejects.toThrow('upserting is not completed');
    });
  });

  describe('search', () => {
    test('should search collection with vector', async () => {
      const vector = [0.1, 0.2, 0.3];
      mockClient.query.mockResolvedValue([
        { id: 1, score: 0.95, payload: { text: 'hello' } },
      ]);

      const result = await service.search('documents', vector, 5);

      expect(mockClient.query).toHaveBeenCalledWith('documents', {
        query: vector,
        limit: 5,
      });
      expect(result).toHaveLength(1);
      expect(result[0].score).toBe(0.95);
    });
  });

  describe('applyPointStruct', () => {
    test('should create point structure correctly', () => {
      const point = service.applyPointStruct(1, [0.1, 0.2], { text: 'hello' });

      expect(point).toEqual({
        id: 1,
        vector: [0.1, 0.2],
        payload: { text: 'hello' },
      });
    });
  });
});
