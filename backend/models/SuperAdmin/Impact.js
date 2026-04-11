import mongoose from "mongoose";
const impactSchema = new mongoose.Schema({
  typeImpact: {
    type: String,
    required: true,
    unique: true
  }
}, {
  timestamps: true
});

export default mongoose.model("Impact", impactSchema);