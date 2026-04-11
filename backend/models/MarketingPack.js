import mongoose from 'mongoose';

const marketingPackSchema = new mongoose.Schema({
  budgetTier: {
    type: String,
    required: true,
    enum: ['bas', 'moyenne', 'haut']
  },
  category: {
    type: String,
    required: true
  },
  packName: {
    type: String,
    required: true
  },
  theme: String,
  details: String,
  panelTypesContent: String,
  price: {
    type: Number,
    required: true
  },
  coverageRate: Number,
  notorieteContribution: Number,
  tauxInteret: Number,
  tauxAchat: Number,
  tauxFidelisation: Number,
  tauxRecommandation: Number,
  scoreImage: Number,
  audience: String,
  vuesParJour: String,
  expositionsParMois: Number,
  nomFictif: String,
  // For digital specific fields
  digitalMetrics: {
    seoVisitors: Number,
    seaVisitors: Number,
    socialReferrals: Number,
    interactionsPerPost: String,
    clicksPerChannel: String,
    impressionsPerChannel: String,
    seoSeaPositioning: String,
    reach: String
  }
}, { timestamps: true });

const MarketingPack = mongoose.model('MarketingPack', marketingPackSchema);

export default MarketingPack;
