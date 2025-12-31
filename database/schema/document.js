const { default: mongoose } = require("mongoose");

/**
 * Document metadata
 */

const schema = new mongoose.Schema({
  filename: String,
  size: String,
  status: String,
  type: String,
});

const DocumentModal = mongoose.model("Document", schema);

module.exports = DocumentModal;
