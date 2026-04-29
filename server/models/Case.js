const mongoose = require("mongoose");

const CaseSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  score: Number,
  riskLevel: String,
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Case", CaseSchema);
