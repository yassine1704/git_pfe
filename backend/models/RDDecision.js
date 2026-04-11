import mongoose from 'mongoose';

const rdDecisionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    },
    quarter: { type: Number, required: true },
    tab: { 
        type: String, 
        enum: ['Technologies', 'Matériaux avancés', 'Design', 'Fonctionnalités'], 
        required: true 
    },
    investment: { type: Number, default: 0 },
    selections: mongoose.Schema.Types.Mixed, // Dynamic based on tab
    partnershipType: String,
    stats: {
        totalInvested: { type: Number, default: 0 },
        level: { type: Number, default: 1 },
        progress: { type: Number, default: 0 },
        nextLevelCost: { type: Number, default: 5000 }
    }
}, { timestamps: true });

const RDDecision = mongoose.model('RDDecision', rdDecisionSchema);
export default RDDecision;
