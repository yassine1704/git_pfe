import mongoose from 'mongoose';

const BanqueSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        unique: true,
    },
    montant: {
        type: Number,
        required: true,
    },
    dureeRemboursement: {
        type: Number,
        required: true,
    },
    tauxInteretMinimal: {
        type: Number,
        required: true,
    },
    delaisGrace: {
        type: Number,
        required: true,
    },
    dureeEtudeDossier: {
        type: Number,
        required: true,
    },
    MaximumPret: {
        type: Number,
        required: true,
    },
    minimumApport: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model('Banque', BanqueSchema);
