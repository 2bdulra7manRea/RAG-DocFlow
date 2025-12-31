const { QdrantClient } = require("@qdrant/qdrant-js");

class QdrantVectorDatabaseService {
  port;
  host;
  client;

  constructor(port, host) {
    this.port = port;
    this.host = host;
    this.client = new QdrantClient({ port: this.port, host: this.host });
  }

  async createCollection(collectionName, size) {
    if (!this.client) {
      throw new Error("Client is not defined");
    }

    await this.client.createCollection(collectionName, {
      vectors: { size, distance: "Dot" },
    });
  }

  async insert(collectionName, points) {
    const isCollectionExists = await this.client.collectionExists(
      collectionName
    );
    if (!isCollectionExists) {
      throw new Error("collection is not found!");
    }

    const result = await this.client.upsert(collectionName, {
      wait: true,
      points: points,
    });

    if (result.status !== "completed") {
      throw new Error("upserting is not completed");
    }

    return result;
  }

  applyPointStruct(id, vector, payload) {
    return { id, vector, payload };
  }

  async search(collectionName, vector, limit) {
    const result = await this.client.query(collectionName, {
      query: vector,
      limit: limit,
    });

    return result;
  }
}

module.exports = QdrantVectorDatabaseService;
