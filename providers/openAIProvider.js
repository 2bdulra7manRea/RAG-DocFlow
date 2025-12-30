const { OpenAI } = require("openai");
const { ROLES } = require("../enum");

class OpenAiProvider {
  generationModel;
  embedModal;
  client;
  defaultMaxOutputTokens;
  defaultTemperature;
  defaultMaxChars;

  constructor(
    embedModal,
    generationModel,
    maxOutputTokens = 1000,
    temperature = 0.1,
    maxChars = 1000
  ) {
    this.defaultMaxOutputTokens = maxOutputTokens;
    this.defaultTemperature = temperature;
    this.defaultMaxChars = maxChars;
    (this.generationModel = generationModel), (this.embedModal = embedModal);
    this.client = new OpenAI();
  }

  setGenerationModel(modelId) {
    this.generationModel = modelId;
  }

  setEmbedModal(modelId) {
    this.embedModal = modelId;
  }

  processText(text) {
    return text.slice(0, this.defaultMaxChars + 1).trim();
  }

  async generateText(
    prompt,
    chatHistory,
    role = ROLES.USER,
    maxOutputTokens,
    temperature
  ) {
    if (!this.client) {
      throw new Error("the client is undefined");
    }
    if (!this.generationModel) {
      throw new Error("generation Modal is undefined");
    }

    chatHistory.push(this.contructPrompt(role, prompt));

    const response = await this.client.responses.create({
      model: this.generationModel,
      input: chatHistory,
      temperature: temperature ? temperature : this.defaultTemperature,
      max_output_tokens: maxOutputTokens
        ? maxOutputTokens
        : this.defaultMaxOutputTokens,
    });

    if (!response || !response.id || !response.output_text) {
      throw new Error("failed to generate output text");
    }

    return { id: response.id, output: response.output_text };
  }

  async embedText(input) {
    if (!this.client) {
      throw new Error("the client is undefined");
    }

    if (!this.embedModal) {
      throw new Error("embed Modal is undefined");
    }

    const response = await this.client.embeddings.create({
      input: input,
      model: this.embedModal,
    });

    if (
      !response._request_id ||
      !response.data ||
      !response.data[0].embedding
    ) {
      throw new Error("failed to embed the text");
    }

    return response.data[0].embedding;
  }

  contructPrompt(role, prompt) {
    return { role, prompt: this.processText(prompt) };
  }
}

module.exports = OpenAiProvider;