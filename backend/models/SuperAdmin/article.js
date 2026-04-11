import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema({
  nom: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true,
    trim: true
  }
});

export default mongoose.model("Article", ArticleSchema);
