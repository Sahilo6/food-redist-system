const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  donationId:  { type: mongoose.Schema.Types.ObjectId, ref: "Donation", required: true },
  ngoId:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  status:      { type: String, enum: ["pending", "assigned", "picked", "delivered"], default: "pending" },
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model("Request", requestSchema);