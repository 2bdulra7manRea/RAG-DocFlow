const { default: mongoose } = require("mongoose");
/**
 *  Conversation & memory management
 */
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  sessionId: { type: String, index: true },
  messages: [
    {
      role: { type: String, enum: ['user', 'assistant', 'system'], default: 'user' },
      content: { type: String },
      metadata: { type: Object },
      createdAt: { type: Date, default: Date.now },
    },
  ],
  lastQuestion: { type: String },
  lastAnswer: { type: String },
  relatedDocuments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }],
}, { timestamps: true });

const ChatHistoryModal = mongoose.model("ChatHistory", schema);

module.exports = ChatHistoryModal;
