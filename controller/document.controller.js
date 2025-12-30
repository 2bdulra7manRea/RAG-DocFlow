/**
 *  this function for upload the document and store them in db
 *  it sets the history for the document with inital status as NOT_STARTED
 */
function uploadDocument(req, res) {
  const info = req.file;

  res.json({ message: "uploaded file", file: info });
}

module.exports = { uploadDocument };

