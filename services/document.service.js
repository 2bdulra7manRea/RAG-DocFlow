const fs = require("fs");
const fileEvent = require("../helpers/event/fileEvent");
const { PDFParse } = require("pdf-parse");
const { COLLECTIONS_VECTORS } = require("../helpers/constents");
const logApplication = require("../helpers/log/log.sevice");
const {
  openAiProvider,
  qdrantVectorDatabaseService,
} = require("../helpers/configs");

/**
 *
 *  process and store the chunks
 */
async function processChunks(chunks) {
  const vectors = await openAiProvider.embedText(chunks);
  const mappedVectorsWithPayload = chunks.map((chunk, i) => {
    return { id: i, vector: vectors[i], payload: { text: chunk } };
  });

  await qdrantVectorDatabaseService.insert(
    COLLECTIONS_VECTORS.DOCUMENTS,
    mappedVectorsWithPayload
  );
}

// chunk based on fixed size;
async function processPdfPage(textPage) {
  const TEXT_SIZE = textPage.length;
  const FIXED_SIZE = 300;
  const chunks = [];

  let counter = 0;
  while (counter < TEXT_SIZE) {
    const fixedSizeText = textPage.slice(counter, counter + FIXED_SIZE);
    chunks.push(fixedSizeText);
    counter += FIXED_SIZE;
  }
  await processChunks(chunks);
}

function processDocument(folder, filename) {
  const path = folder + "/" + filename;

  const readstream = fs.createReadStream(path);

  const chunkedData = [];

  readstream.on("data", (chunk) => {
    chunkedData.push(chunk);
  });

  readstream.on("end", async () => {
    const buffer = Buffer.concat(chunkedData);
    const parser = new PDFParse({ data: buffer });
    const resultText = await parser.getText();
    for (let index = 0; index < resultText.total; index++) {
      await processPdfPage(resultText.getPageText(index + 1));
    }
  });

  readstream.on("error", (error) => {
    logApplication.info("error happend");
  });
}

fileEvent.on("file-uploaded", (message) => {
  logApplication.info("file-uploaded event received", message);

  if (message && message.filename) {
    logApplication.info("processing uploaded file", message.filename);
    processDocument("helpers/upload", message.filename);
  } else {
    logApplication.warn(
      "file-uploaded event missing filename property",
      message
    );
  }
});

module.exports = { processDocument };
