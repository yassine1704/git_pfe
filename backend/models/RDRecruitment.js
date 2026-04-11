import mongoose from 'mongoose';

const rdRecruitmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    },
    quarter: { type: Number, required: true },
    effectif: { type: Number, default: 0 },
    qualification: { type: String, default: 'Expérimenté' },
    formation: String
}, { timestamps: true });

const RDRecruitment = mongoose.model('RDRecruitment', rdRecruitmentSchema);
export default RDRecruitment;
