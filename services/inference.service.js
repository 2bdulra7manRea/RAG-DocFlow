const {
  openAiProvider,
  qdrantVectorDatabaseService,
} = require("../helpers/configs");

async function retrieveAndAnswer(question, userId) {
  if (!question || !userId) {
    throw new Error("Question and userId must be defined");
  }

  const resultEmbedText = await openAiProvider.embedText(question);

  const vectorsSimilarResults = await qdrantVectorDatabaseService.search(
    COLLECTIONS_VECTORS.DOCUMENTS,
    resultEmbedText,
    3
  );

  const retrievedDocs = [];

  vectorsSimilarResults.points.forEach((d) => {
    retrievedDocs.push({ content: d.payload.text });
  });

  const stringBuilder = retrievedDocs
    .map((d, i) => `Document${i + 1} : ${d.content}`)
    .join("\n\n");

  const aiAnswer = await openAiProvider.generateText(
    question,
    stringBuilder,
    ROLES.USER
  );

  if (!aiAnswer || !aiAnswer.output) {
    throw new Error("Not able to answer");
  }

  return aiAnswer.output;
}

module.exports = { retrieveAndAnswer };
