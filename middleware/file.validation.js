// fieldname	Field name specified in the form
// originalname	Name of the file on the user's computer
// encoding	Encoding type of the file
// mimetype	Mime type of the file
// size	Size of the file in bytes
// destination	The folder to which the file has been saved	DiskStorage
// filename	The name of the file within the destination	DiskStorage
// path	The full path to the uploaded file	DiskStorage
// buffer

const { FILE_SIZE } = require("../enum");

function uploadFileMiddleware(file) {
  if (typeof file.size === "number" && file.size > FILE_SIZE) {
    return { status: false, error: "file size is too large" };
  }

  if (file.mimetype !== "application/pdf") {
    return { status: false, error: "the file type is not application/pdf" };
  }

  const originalName = file.originalname || "";
  const isPdfExtension = originalName.toLowerCase().endsWith(".pdf");
  if (!isPdfExtension) {
    return { status: false, error: "the file extension is not pdf" };
  }

  if (originalName.includes("/")) {
    return { status: false, error: "the file name must not include any /" };
  }
  if (originalName.length > 200) {
    return {
      status: false,
      error: "the file name length must be less than 200 chars ",
    };
  }

  return { status: true, error: null };
}

function applyDocumentMiddleware(req, file, cb) {
  const result = uploadFileMiddleware(file);

  if (!result.status) {
    cb(new Error(result.error));
    return;
  }

  cb(null, true);
}

module.exports = { applyDocumentMiddleware };
