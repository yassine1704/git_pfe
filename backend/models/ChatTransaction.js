import mongoose from "mongoose";

const ChatTransactionSchema = new mongoose.Schema({
    typeDemande: { type: String, enum: ['vente', 'achat'], required: true },
    type: { type: String, required: true },
    gamme: { type: String }, // Entrée de gamme, Moyenne gamme, Haut gamme
    quantite: { type: Number, required: true },
    prix: { type: String },
    prixNegociable: { type: Boolean, default: false },
    prixPropose: { type: String },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
    confirmed: { type: Boolean, default: false },
    responses: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
        status: { type: String, enum: ['accepted', 'refused'], default: 'accepted' }
    }],
    negotiations: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
        price: { type: String },
        status: { type: String, enum: ['pending', 'accepted', 'refused'], default: 'pending' },
        createdAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

export default mongoose.model("ChatTransaction", ChatTransactionSchema);
