import mongoose from "mongoose";

const GammeSchema = new mongoose.Schema({
  articleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Article",
    required: true
  },
  typeGamme: {
    type: String,
    enum: ["bas", "moyen", "haut"],
    required: true
  },
  dimension: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: v => v >= 0,
      message: "La dimension doit être un nombre positif"
    }
  },
  prixMoyenDepart: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: v => v >= 0,
      message: "Le prix moyen de départ doit être un nombre positif"
    }
  },
  limitePsychologique: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: v => v >= 0,
      message: "La limite psychologique doit être un nombre positif"
    }
  },
  image: {
    data: Buffer,
    contentType: String,
    filename: String
  }
});

// Index to ensure unique type per article
GammeSchema.index({ articleId: 1, typeGamme: 1 }, { unique: true });

export default mongoose.model("Gamme", GammeSchema);
