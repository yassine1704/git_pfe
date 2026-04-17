import mongoose from "mongoose";

const EmpruntSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true,
  },
  banque: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Banque",
    required: true,
  },
  round: {
    type: Number,
    required: true,
  },
  apport: {
    type: Number,
    required: true,
    min: 0,
  },
  paiementAnticipe: {
    type: Number,
    default: 0,
    min: 0,
  },
  rembourse: {
    type: Boolean,
    default: false, // false = en cours de remboursement
  }
});

export default mongoose.model("Emprunt", EmpruntSchema);
