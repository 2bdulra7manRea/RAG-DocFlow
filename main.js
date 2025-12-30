const express = require("express");
const multer = require("multer");
const { uploadDocument } = require("./controller/document.controller");
const { applyDocumentMiddleware } = require("./middleware/file.validation");

const application = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage, fileFilter: applyDocumentMiddleware });

application.post("/new/document", upload.single("document"), uploadDocument);

application.listen(3000, () => {
  console.log("Server is running on port:", 3000);
});
