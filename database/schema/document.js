const { default: mongoose } = require("mongoose");

/**
 * Document metadata
 */

const schema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalname: { type: String },
  path: { type: String, required: true },
  size: { type: Number },
  mimetype: { type: String },
  status: {
    type: String,
    enum: ['NOT_STARTED', 'PROCESSING', 'EMBEDDING', 'EMBEDDED', 'ERROR'],
    default: 'NOT_STARTED',
  },
  type: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  numPages: { type: Number },
  chunks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Chunk' }],
  metadata: { type: Object },
}, { timestamps: true });

const DocumentModal = mongoose.model("Document", schema);

module.exports = DocumentModal;
