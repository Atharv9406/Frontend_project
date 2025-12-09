const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  image: String, // path to uploaded/cropped image
  name: { type: String, required: true },
  description: String
}, { timestamps: true });

module.exports = mongoose.model("Project", ProjectSchema);
