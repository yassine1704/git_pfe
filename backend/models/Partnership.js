import mongoose from 'mongoose';

const partnershipSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    },
    name: { type: String, required: true },
    type: { type: String, required: true },
    cost: { type: Number, default: 0 },
    img: String,
    isActive: { type: Boolean, default: false },
    progress: { type: Number, default: 0 },
    duration: { type: Number, default: 5 }, // Trimestres
    stats: {
        quarterlyInvestment: { type: Number, default: 0 },
        totalInvested: { type: Number, default: 0 },
        level: { type: Number, default: 1 },
        nextLevelCost: { type: Number, default: 5000 }
    },
    details: mongoose.Schema.Types.Mixed // Specific fields like 'Technologie', 'Rating'
}, { timestamps: true });

const Partnership = mongoose.model('Partnership', partnershipSchema);
export default Partnership;
