const { default: mongoose } = require("mongoose");

const schema = new mongoose.Schema({
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true, index: true },
  pageNumber: { type: Number, default: 1 },
  chunkIndex: { type: Number, default: 0 },
  text: { type: String, required: true },
  textLength: { type: Number },
  vector: { type: [Number] },
  embeddingStatus: { type: String, enum: ['PENDING', 'EMBEDDED', 'FAILED'], default: 'PENDING' },
  payload: { type: Object },
}, { timestamps: true });

// Text index for search
schema.index({ text: 'text' });

const ChunkModal = mongoose.model("Chunk", schema);

module.exports = ChunkModal;
