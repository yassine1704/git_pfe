import mongoose from "mongoose";
const gameEventImpactSchema = new mongoose.Schema({
  game: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Game',
    required: true
  },
  eventImpact: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EventImpact',
    required: true
  },
  round: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Round',
    required: true
  },
  config: {
    frequency: {
      type: String,
      enum: ['ponctuel', 'repetitif'],
      default: 'ponctuel'
    },
    repeatAfter: {
      type: Number,
      default: null // Nombre de rounds après lesquels l'événement se répète
    },
    visibility: {
      type: String,
      enum: ['visible', 'hidden'],
      default: 'hidden'
    },
    visibleAtRound: {
      type: Number,
      default: null // Round à partir duquel l'événement devient visible
    }
  }
});
export default mongoose.model("GameEventImpact", gameEventImpactSchema);