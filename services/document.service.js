const fs = require("fs");

function processDocument(folder, filename) {
  // fetch the document/
  // split into chunks
  // embeded the chunk
  // store the result in db

  const path = folder + "/" + filename;

  const readstream = fs.createReadStream(path);

  readstream.on("data", (chunk) => {
    console.log("chunk file :", filename, chunk);
  });

  readstream.on("end", () => {
    console.log(".......file is done.....");
  });

  readstream.on("error", (error) => {
    console.log("error happend");
  });
}

module.exports = { processDocument };
