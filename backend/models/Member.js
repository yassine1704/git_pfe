import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    dept: { type: String, required: true },
    date: { type: Date, required: true },
    level: { type: String, required: true },
    avatar: { type: String, default: 'https://via.placeholder.com/40' },
    status: { type: String, enum: ['Active', 'On Leave', 'Contract'], default: 'Active' }
}, { timestamps: true });

export default mongoose.model('Member', memberSchema);
