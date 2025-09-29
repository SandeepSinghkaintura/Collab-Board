const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a board name"],
      trim: true,
      maxlength: [100, "Board name cannot be more than 100 characters"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for tasks (not stored in DB, computed on query)
boardSchema.virtual("tasks", {
  ref: "Task",
  localField: "_id",
  foreignField: "board",
});

// Index for faster queries
boardSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Board", boardSchema);
