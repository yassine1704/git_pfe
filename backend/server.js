import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import achatRoutes from "./routes/achatRoutes.js";
import recrutementRoutes from "./routes/recrutementRoutes.js";
import assuranceRoutes from "./routes/assuranceRoutes.js";
import qualiteRoutes from "./routes/qualiteRoutes.js";
import qualiteCertRoutes from "./routes/qualiteCertRoutes.js";
import qualiteDecisionRoutes from "./routes/qualiteDecisionRoutes.js";
import ameliorationRoutes from "./routes/ameliorationRoutes.js";
import logistiqueRoutes from "./routes/logistiqueRoutes.js";
import logistiqueAchatRoutes from "./routes/logistiqueAchatRoutes.js";
import logistiqueCamionRoutes from "./routes/logistiqueCamionRoutes.js";
import logistiqueInfraRoutes from "./routes/logistiqueInfraRoutes.js";
import logistiqueLivraisonRoutes from "./routes/logistiqueLivraisonRoutes.js";
import fournisseurRoutes from "./routes/fournisseurRoutes.js";

import playerDecisionRoutes from "./routes/playerDecisionRoutes.js";
import rdRoutes from "./routes/rdRoutes.js";
import rhRoutes from "./routes/rhRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import productionRoutes from "./routes/productionRoutes.js";
import marketingDecisionRoutes from "./routes/MarketingDecisionRoutes.js";
import marketingKPIRoutes from "./routes/MarketingKPIRoutes.js";
import marketingChatbotRoute from "./routes/MarketingChatbotRoute.js";
import marketingPackRoutes from "./routes/MarketingPackRoutes.js";
import bourseChatbotRoute from "./routes/BourseChatbotRoute.js";
import banqueRouter from "./routes/BanqueRouter.js";
import empruntRoutes from "./routes/empruntRoutes.js";
import banqueChatbotRoute from "./routes/chatbotRoute.js";
import commonChatbotRoute from "./routes/commonChatbotRoute.js";
import userManagementRoutes from "./routes/userManagementRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// ... skipping other imports to inject properly ...



dotenv.config();

const app = express();
const httpServer = createServer(app);

// Socket.IO setup
const io = new SocketIOServer(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
    }
});

// Store connected users: userId -> socketId
const onlineUsers = new Map();

io.on('connection', (socket) => {
    console.log('[Socket.IO] New connection:', socket.id);

    // User joins with their userId
    socket.on('user-online', (userId) => {
        onlineUsers.set(userId, socket.id);
        io.emit('online-users', Array.from(onlineUsers.keys()));
        console.log(`[Socket.IO] User ${userId} is online`);
    });

    // Join a chat room
    socket.on('join-room', (roomId) => {
        socket.join(roomId);
        console.log(`[Socket.IO] Socket ${socket.id} joined room ${roomId}`);
    });

    // New message sent
    socket.on('send-message', async (data) => {
        const { roomId, senderId, content, senderName, type } = data;
        try {
            // Import models dynamically to avoid circular deps
            const { default: ChatMessage } = await import('./models/ChatMessage.js');
            const { default: ChatRoom } = await import('./models/ChatRoom.js');

            const msg = await ChatMessage.create({
                roomId,
                senderId,
                content,
                type: type || 'text',
                readBy: [senderId],
            });

            // Update room lastMessage
            await ChatRoom.findByIdAndUpdate(roomId, {
                lastMessage: { content, senderId, createdAt: msg.createdAt, type: type || 'text' }
            });

            // Broadcast to room
            io.to(roomId).emit('new-message', {
                _id: msg._id.toString(),
                roomId,
                senderId: { _id: senderId, name: senderName },
                content,
                type: msg.type,
                readBy: [senderId],
                createdAt: msg.createdAt,
            });
        } catch (err) {
            console.error('[Socket.IO] send-message error:', err.message);
        }
    });

    // Typing indicator
    socket.on('typing', ({ roomId, userId, userName }) => {
        socket.to(roomId).emit('user-typing', { userId, userName });
    });
    socket.on('stop-typing', ({ roomId }) => {
        socket.to(roomId).emit('user-stop-typing');
    });

    // Transactions Sync
    socket.on('new-transaction', (transaction) => {
        io.emit('new-transaction', transaction);
    });

    socket.on('update-transaction', (transaction) => {
        io.emit('update-transaction', transaction);
    });

    // Disconnect
    socket.on('disconnect', () => {
        onlineUsers.forEach((sId, userId) => {
            if (sId === socket.id) onlineUsers.delete(userId);
        });
        io.emit('online-users', Array.from(onlineUsers.keys()));
        console.log('[Socket.IO] Disconnected:', socket.id);
    });
});

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve supplier images from frontend assets
app.use('/images', express.static(path.join(__dirname, '../frontend/src/assets/images')));
// Serve chat and other uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use("/api/auth", authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/achat', achatRoutes);
app.use('/api/recrutement', recrutementRoutes);
app.use('/api/assurance', assuranceRoutes);
app.use('/api/qualite', qualiteRoutes);
app.use('/api/qualite-cert', qualiteCertRoutes);
app.use('/api/qualite-decision', qualiteDecisionRoutes);
app.use('/api/amelioration', ameliorationRoutes);
app.use('/api/logistique', logistiqueRoutes);
app.use('/api/logistique-achat', logistiqueAchatRoutes);
app.use('/api/logistique-camion', logistiqueCamionRoutes);
app.use('/api/logistique-infra', logistiqueInfraRoutes);
app.use('/api/logistique-livraison', logistiqueLivraisonRoutes);
app.use('/api/fournisseurs', fournisseurRoutes);
app.use('/api/player-decisions', playerDecisionRoutes);
app.use('/api/rd', rdRoutes);
app.use('/api/rh', rhRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/production", productionRoutes);
app.use("/api/marketing-decisions", marketingDecisionRoutes);
app.use("/api/marketing-kpis", marketingKPIRoutes);
app.use("/api/marketing-chatbot", marketingChatbotRoute);
app.use("/api/marketing-packs", marketingPackRoutes);
app.use("/api/bourse-chatbot", bourseChatbotRoute);
app.use("/api/banques", banqueRouter);
app.use("/api/emprunts", empruntRoutes);
app.use("/api/banque-chatbot", banqueChatbotRoute);
app.use("/api/chatbot", commonChatbotRoute);
app.use("/api/users", userManagementRoutes);
app.use("/api/chat", chatRoutes);



app.get("/", (req, res) => res.send("API running"));

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('>>> [GLOBAL ERROR]:', err);
    res.status(500).json({
        error: 'Global Server Error',
        message: err.message,
        stack: err.stack
    });
});

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
