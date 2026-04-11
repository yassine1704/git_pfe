import mongoose from "mongoose";

const eventImpactSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  impact: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Impact',
    required: true
  },
  tauxImpact: {
    type: Number,
    required: true
  },
  groupeN: {
    type: Number,
    default: 0
  }
});

export default mongoose.model("EventImpact", eventImpactSchema);