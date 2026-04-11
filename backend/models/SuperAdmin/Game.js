import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  level: {
    type: Number,
    required: true
  },
  levelActuelle: {
    type: Number,
    default: 0
  },
  nbTrimestre: {
    type: Number,
    required: true
  },
  trimestreActuelle: {
    type: Number,
    default: 0
  },
  nbLicence: {
    type: Number,
    required: true,
    default: 1
  },
  description: {
    type: String,
    required: true
  },
  produitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Article",
    required: true
  },
  mode: {
    type: String,
    enum: ["single", "multi"],
    required: true
  },
  image: {
    data: Buffer,
    contentType: String,
    filename: String
  },
  devise: {
    type: String,
    enum: ["EUR", "USD", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "MAD", "DZD", "TND", "XOF", "XAF"],
    default: "TND"
  },
  smig: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxInteretDebiteur: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxInteretCrediteur: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  coutEnergie: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementMachine: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementBatiment: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementCertification: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementRD: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementPhotovoltaique: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  tauxAmortissementMaterielRoulant: {
    type: Number,
    default: 0.000,
    get: v => parseFloat(v.toFixed(3)),
    set: v => parseFloat(v.toFixed(3))
  },
  demandeMarche: {
    type: Number,
    required: true,
    validate: {
      validator: v => v > 0,
      message: "La demande de marché doit être un nombre positif non nul"
    }
  }
});

export default mongoose.model("Game", gameSchema);
