const fs = require("fs");
const logApplication = require("../log/log.sevice");
const fileEvent = require("../event/fileEvent");
const { PDFParse } = require("pdf-parse");

async function processPdfPage(textPage) {
  // const newLinesArr = textPage.split("/\r?\n/"); 
  // for (let index = 0; index < newLinesArr.length; index++) {
  //   console.log(index, " :", newLinesArr[index]);
  // }

  const words = textPage.split(" ");

  for (let index = 0; index < words.length; index++) {
    console.log(index, " :", words[index]);
  }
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
    processDocument("upload", message.filename);
  } else {
    logApplication.warn(
      "file-uploaded event missing filename property",
      message
    );
  }
});

module.exports = { processDocument };
