const { default: mongoose } = require("mongoose");

const schema = new mongoose.Schema({});

const ChunkModal = mongoose.model("Chunk", schema);

module.exports = ChunkModal;
