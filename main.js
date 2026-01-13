const express = require("express");
const multer = require("multer");
require('dotenv').config()
require('./helpers/configs/index')
require("./services/document.service");
const { uploadDocument } = require("./controller/document.controller");
const { answerQuestion } = require("./controller/question.controller");
const { applyDocumentMiddleware } = require("./helpers/middleware/file.validation");

const application = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "helpers/upload/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: applyDocumentMiddleware,
  limits: {
    fileSize: 14 * 1024 * 1024,
  },
});

application.post("/new/document", upload.single("document"), uploadDocument);

application.post("/question", answerQuestion);

application.listen(3000, () => {
  console.log("Server is running on port:", 3000);
});
