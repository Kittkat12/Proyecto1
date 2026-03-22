const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "UserTemp", required: true },
    name: { type: String, required: true, trim: true },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "daily",
    },
    goal: { type: Number, default: 1, min: 1 },
    isActive: { type: Boolean, default: true },

    streak: { type: Number, default: 0 },
    completedDates: { type: [String], default: [] },
    lastCompletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Habit", habitSchema);