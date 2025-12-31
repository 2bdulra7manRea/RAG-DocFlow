const express = require("express");
const multer = require("multer");
require("./services/document.service");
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

const upload = multer({
  storage,
  fileFilter: applyDocumentMiddleware,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

application.post("/new/document", upload.single("document"), uploadDocument);

application.post("/question", (req, res) => {
  const body = req.body;
  const { question } = body;
  res.json({ question, answer: "" });
});

application.listen(3000, () => {
  console.log("Server is running on port:", 3000);
});
