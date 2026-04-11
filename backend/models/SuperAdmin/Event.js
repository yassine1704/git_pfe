import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  libelle: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    data: Buffer,
    contentType: String,
    filename: String
  }
}, {
  timestamps: true
});

export default mongoose.model("Event", eventSchema);
