import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';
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

// ... skipping other imports to inject properly ...



dotenv.config();

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve supplier images from frontend assets
app.use('/images', express.static(path.join(__dirname, '../frontend/src/assets/images')));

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
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
