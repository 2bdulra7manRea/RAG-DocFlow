const OpenAiProvider = require("../../providers/openAIProvider");
const QdrantVectorDatabaseService = require("../../services/qdrant.service");

const openAiProvider = new OpenAiProvider("text-embedding-3-small", "gpt-5");
const qdrantVectorDatabaseService = new QdrantVectorDatabaseService(
  "localhost",
  6333
);

module.exports = { openAiProvider, qdrantVectorDatabaseService };
