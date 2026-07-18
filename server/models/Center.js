const mongoose = require("mongoose");

const centerSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "Provider", required: true },
    centerName: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    address: { type: String, required: true },
    location: {
      latitude: { type: Number },
      longitude: { type: Number },
    },
    photos: [{ type: String }],
    capacity: { type: Number, required: true, default: 0 },
    availableCapacity: { type: Number, required: true, default: 0 },
    operatingHours: {
      open: { type: String, default: "08:00" },
      close: { type: String, default: "18:00" },
    },
    pricing: {
      hourly: { type: Number, default: 0 },
      daily: { type: Number, default: 0 },
      monthly: { type: Number, default: 0 },
    },
    ageGroups: [{ type: String }],
    facilities: [{ type: String }],
    isActive: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

centerSchema.index({ centerName: "text", address: "text", description: "text" });

module.exports = mongoose.model("Center", centerSchema);
