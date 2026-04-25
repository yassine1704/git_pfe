import Users from "../models/Users.js";
import ChatRoom from "../models/ChatRoom.js";
import ChatMessage from "../models/ChatMessage.js";

// ─── GET /api/chat/players ────────────────────────────────────────────────────
// Retourne tous les joueurs disponibles (pour la liste de contacts)
export const getPlayers = async (req, res) => {
    try {
        const players = await Users.find({
            role: 'joueur',
            actif: { $ne: false },
            _id: { $ne: req.user._id } // Exclure soi-même
        }).select('_id name email').sort({ name: 1 });

        res.status(200).json({ success: true, players });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── GET /api/chat/rooms ──────────────────────────────────────────────────────
// Retourne toutes les rooms de l'utilisateur connecté
export const getRooms = async (req, res) => {
    try {
        const rooms = await ChatRoom.find({
            participants: req.user._id
        })
            .populate('participants', '_id name email')
            .sort({ updatedAt: -1 });

        res.status(200).json({ success: true, rooms });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── POST /api/chat/rooms/direct ─────────────────────────────────────────────
// Créer ou retrouver une conversation directe avec un autre joueur
export const getOrCreateDirectRoom = async (req, res) => {
    try {
        const { targetUserId } = req.body;
        const myId = req.user._id;

        // Chercher si une room directe existe déjà entre ces 2 joueurs
        let room = await ChatRoom.findOne({
            type: 'direct',
            participants: { $all: [myId, targetUserId], $size: 2 }
        }).populate('participants', '_id name email');

        if (!room) {
            room = await ChatRoom.create({
                type: 'direct',
                participants: [myId, targetUserId],
            });
            room = await ChatRoom.findById(room._id).populate('participants', '_id name email');
        }

        res.status(200).json({ success: true, room });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── POST /api/chat/rooms/group ───────────────────────────────────────────────
// Créer un groupe
export const createGroupRoom = async (req, res) => {
    try {
        const { name, participantIds } = req.body;
        const myId = req.user._id;

        const allParticipants = [...new Set([myId.toString(), ...participantIds])];

        const room = await ChatRoom.create({
            type: 'group',
            name: name || 'Groupe',
            participants: allParticipants,
        });

        const populated = await ChatRoom.findById(room._id).populate('participants', '_id name email');
        res.status(201).json({ success: true, room: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── GET /api/chat/rooms/:roomId/messages ────────────────────────────────────
// Récupérer l'historique d'une conversation
export const getMessages = async (req, res) => {
    try {
        const { roomId } = req.params;
        const myId = req.user._id;

        // Vérifier que l'utilisateur est bien participant
        const room = await ChatRoom.findOne({ _id: roomId, participants: myId });
        if (!room) return res.status(403).json({ success: false, message: "Accès refusé" });

        const messages = await ChatMessage.find({ roomId })
            .populate('senderId', '_id name')
            .sort({ createdAt: 1 });

        // Marquer comme lu
        await ChatMessage.updateMany(
            { roomId, readBy: { $ne: myId } },
            { $addToSet: { readBy: myId } }
        );

        res.status(200).json({ success: true, messages });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── TRANSACTIONS (Besoins Vente/Achat) ───────────────────────────────────────

import ChatTransaction from "../models/ChatTransaction.js";

// GET /api/chat/transactions
export const getTransactions = async (req, res) => {
    try {
        const transactions = await ChatTransaction.find()
            .populate('senderId', '_id name')
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, transactions });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// POST /api/chat/transactions
export const createTransaction = async (req, res) => {
    try {
        const { typeDemande, type, gamme, quantite, prix, prixNegociable, prixPropose } = req.body;
        const senderId = req.user._id;

        const newTx = await ChatTransaction.create({
            typeDemande, type, gamme, quantite, prix, prixNegociable, prixPropose, senderId, confirmed: true
        });

        const populatedTx = await ChatTransaction.findById(newTx._id).populate('senderId', '_id name');
        res.status(201).json({ success: true, transaction: populatedTx });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// PUT /api/chat/transactions/:id
export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { type, gamme, quantite, prix, prixNegociable, prixPropose } = req.body;

        const tx = await ChatTransaction.findOneAndUpdate(
            { _id: id, senderId: req.user._id }, // Ensure only the owner can update
            { type, gamme, quantite, prix, prixNegociable, prixPropose },
            { new: true }
        ).populate('senderId', '_id name');

        if (!tx) {
            return res.status(403).json({ success: false, message: "Non autorisé ou transaction introuvable" });
        }

        res.status(200).json({ success: true, transaction: tx });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// POST /api/chat/transactions/:id/respond
export const respondToTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'accepted' | 'refused'
        const myId = req.user._id;

        const tx = await ChatTransaction.findById(id);
        if (!tx) return res.status(404).json({ success: false, message: "Transaction introuvable" });

        if (tx.senderId.toString() === myId.toString()) {
            return res.status(403).json({ success: false, message: "Vous ne pouvez pas répondre à votre propre demande" });
        }

        // Mettre à jour la réponse si elle existe déjà, sinon l'ajouter
        const existingIdx = tx.responses.findIndex(r => r.userId.toString() === myId.toString());
        if (existingIdx > -1) {
            tx.responses[existingIdx].status = status;
        } else {
            tx.responses.push({ userId: myId, status });
        }

        await tx.save();
        const populated = await ChatTransaction.findById(tx._id).populate('senderId', '_id name');

        res.status(200).json({ success: true, transaction: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// POST /api/chat/transactions/:id/negotiate
export const proposeNegotiation = async (req, res) => {
    try {
        const { id } = req.params;
        const { price } = req.body;
        const myId = req.user._id;

        const tx = await ChatTransaction.findById(id);
        if (!tx) return res.status(404).json({ success: false, message: "Transaction introuvable" });

        if (tx.senderId.toString() === myId.toString()) {
            return res.status(403).json({ success: false, message: "Vous ne pouvez pas négocier votre propre demande" });
        }

        // Ajouter la négociation
        tx.negotiations.push({ userId: myId, price, status: 'pending' });
        await tx.save();

        const populated = await ChatTransaction.findById(tx._id).populate('senderId', '_id name').populate('negotiations.userId', '_id name');
        res.status(200).json({ success: true, transaction: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// POST /api/chat/transactions/:id/negotiate/:negId/action
export const handleNegotiationAction = async (req, res) => {
    try {
        const { id, negId } = req.params;
        const { action } = req.body; // 'accepted' | 'refused'
        const myId = req.user._id;

        const tx = await ChatTransaction.findById(id);
        if (!tx) return res.status(404).json({ success: false, message: "Transaction introuvable" });

        if (tx.senderId.toString() !== myId.toString()) {
            return res.status(403).json({ success: false, message: "Seul le propriétaire peut accepter/refuser une négociation" });
        }

        const neg = tx.negotiations.id(negId);
        if (!neg) return res.status(404).json({ success: false, message: "Négociation introuvable" });

        neg.status = action;

        // Si accepté, on met à jour le prix principal de la transaction et on la marque comme confirmée
        if (action === 'accepted') {
            tx.prix = neg.price;
            tx.confirmed = true;
            // Optionnel : Refuser automatiquement les autres négociations en attente
            tx.negotiations.forEach(n => {
                if (n._id.toString() !== negId && n.status === 'pending') {
                    n.status = 'refused';
                }
            });
        }

        await tx.save();

        const populated = await ChatTransaction.findById(tx._id).populate('senderId', '_id name').populate('negotiations.userId', '_id name');
        res.status(200).json({ success: true, transaction: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ─── FILE UPLOAD ─────────────────────────────────────────────────────────────

export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Aucun fichier fourni" });
        }

        // Renvoie l'URL du fichier accessible publiquement
        const fileUrl = `${req.protocol}://${req.get('host')}/uploads/chat/${req.file.filename}`;
        
        // Déterminer le type (image ou file)
        const isImage = req.file.mimetype.startsWith('image/');
        
        res.status(200).json({
            success: true,
            fileUrl,
            fileName: req.file.originalname,
            fileType: isImage ? 'image' : 'file'
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur lors de l'upload", error: err.message });
    }
};
