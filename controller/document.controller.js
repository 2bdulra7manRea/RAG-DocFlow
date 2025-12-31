const fileEvent = require("../helpers/event/fileEvent");

/**
 *  this function for upload the document and store them in db
 *  it sets the history for the document with inital status as NOT_STARTED
 */
function uploadDocument(req, res) {
  const info = req.file;
  
  if (info && info.filename) {
    // emit the uploaded file info so listeners can act on it
    fileEvent.emit("file-uploaded", {
      filename: info.filename,
      originalname: info.originalname,
      path: info.path,
      mimetype: info.mimetype,
      size: info.size,
    });
  }

  res.json({ message: "uploaded file", file: info });
}

module.exports = { uploadDocument };
