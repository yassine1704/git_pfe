// Models/Round.js
import mongoose from "mongoose";
const roundSchema = new mongoose.Schema({
  gameId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Game',
    required: true
  },
  numero: {
    type: Number,
    required: true
  },
  datePassage: {
    type: Date,
    default: null
  },
  heurePassage: {
    type: String,
    default: null
  },
  typePassage: {
    type: String,
    enum: ['-', 'manuel', 'automatique'],
    default: '-'
  },
  etat: {
    type: String,
    enum: ['non_lance', 'en_cours', 'termine'],
    default: 'non_lance'
  },
  phaseMarche: {
    type: String,
    enum: ['lancement', 'croissance', 'maturite', 'declin'],
    default: 'lancement'
  }
}, {
  timestamps: true
});

roundSchema.index({ gameId: 1, numero: 1 }, { unique: true });

export default mongoose.model("Round", roundSchema);