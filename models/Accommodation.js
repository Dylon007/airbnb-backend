const mongoose = require("mongoose");

const accommodationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, default: "Entire Apartment" },
    wifi: { type: Boolean, default: false },
    parking: { type: Boolean, default: false },
    reviews: { type: Number, default: 0 },
    guests: { type: Number, default: 1 },
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 }, // NEW
    enhancedCleaning: { type: Boolean, default: false }, // NEW
    selfCheckIn: { type: Boolean, default: false }, // NEW
    amenities: { type: [String], default: [] }, // NEW
    image: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Accommodation", accommodationSchema);