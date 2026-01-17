const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: true,
      unique: true,
    },
    name: String,
    description: String,
    imageUrl: String,
    contractTypeId: Number,
    contractSignedOn: Date,
    budget: Number,
    isActive: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
