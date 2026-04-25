import express from "express";
import multer from "multer";
import path from "path";
import { protect } from "../middlewares/auth.js";
import {
    getPlayers,
    getRooms,
    getOrCreateDirectRoom,
    createGroupRoom,
    getMessages,
    getTransactions,
    createTransaction,
    updateTransaction,
    respondToTransaction,
    proposeNegotiation,
    handleNegotiationAction,
    uploadFile
} from "../controllers/chatController.js";

const router = express.Router();

// Multer Config for Chat
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/chat/");
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Toutes les routes nécessitent d'être authentifié (joueur, admin, super admin)
router.use(protect);

// POST /api/chat/upload              → Uploader un fichier
router.post("/upload", upload.single('file'), uploadFile);

// GET  /api/chat/players             → Liste des joueurs disponibles
router.get("/players", getPlayers);

// GET  /api/chat/rooms               → Mes conversations
router.get("/rooms", getRooms);

// POST /api/chat/rooms/direct        → Ouvrir/créer une conv directe
router.post("/rooms/direct", getOrCreateDirectRoom);

// POST /api/chat/rooms/group         → Créer un groupe
router.post("/rooms/group", createGroupRoom);

// GET  /api/chat/rooms/:roomId/messages → Historique d'une conversation
router.get("/rooms/:roomId/messages", getMessages);

// ─── TRANSACTIONS ROUTES ─────────────────────────────────────────────────────

// GET /api/chat/transactions        → Historique des transactions
router.get("/transactions", getTransactions);

// POST /api/chat/transactions       → Créer une transaction
router.post("/transactions", createTransaction);

// PUT /api/chat/transactions/:id    → Modifier une transaction
router.put("/transactions/:id", updateTransaction);

// POST /api/chat/transactions/:id/respond → Répondre (Accepter/Refuser)
router.post("/transactions/:id/respond", respondToTransaction);

// POST /api/chat/transactions/:id/negotiate → Proposer un prix
router.post("/transactions/:id/negotiate", proposeNegotiation);

// POST /api/chat/transactions/:id/negotiate/:negId/action → Accepter/Refuser une offre
router.post("/transactions/:id/negotiate/:negId/action", handleNegotiationAction);

export default router;
