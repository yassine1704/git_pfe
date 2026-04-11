import mongoose from 'mongoose';

const PerformanceHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    },
    turn: { type: Number, default: 1 },
    metrics: {
        profit: { type: Number, default: 0 },
        cash: { type: Number, default: 0 },
        marketShare: { type: Number, default: 0 },
        employees: { type: Number, default: 0 },
        innovations: { type: Number, default: 0 }
    },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('PerformanceHistory', PerformanceHistorySchema);
