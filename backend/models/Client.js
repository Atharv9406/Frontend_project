const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  image: String,
  name: { type: String, required: true },
  description: String,
  designation: String
}, { timestamps: true });

module.exports = mongoose.model("Client", ClientSchema);
