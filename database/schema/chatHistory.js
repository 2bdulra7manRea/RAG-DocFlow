const { default: mongoose } = require("mongoose");
/**
 *  Conversation & memory management
 */
const schema = new mongoose.Schema({});

const ChatHistoryModal = mongoose.model("ChatHistory", schema);

module.exports = ChatHistoryModal;
