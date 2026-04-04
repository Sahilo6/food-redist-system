const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  donorId:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodType:   { type: String, required: true },
  quantity:   { type: String, required: true },
  expiryTime: { type: String, required: true },
  location:   { type: String, required: true },
  status:     { type: String, enum: ["available", "requested", "picked", "delivered"], default: "available" },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model("Donation", donationSchema);