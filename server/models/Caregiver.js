const mongoose = require("mongoose");

const caregiverSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "Provider", required: true },
    center: { type: mongoose.Schema.Types.ObjectId, ref: "Center", required: true },
    name: { type: String, required: true },
    experienceYears: { type: Number, default: 0 },
    education: { type: String, default: "" },
    photo: { type: String, default: "" },
    languages: [{ type: String }],
    backgroundCheckVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Caregiver", caregiverSchema);
