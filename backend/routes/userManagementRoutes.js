import express from "express";
import {
    getAllUsers,
    createUser,
    updateUser,
    toggleUserStatus,
} from "../controllers/SuperAdmin/userManagementController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = express.Router();

// Toutes les routes nécessitent : authentifié + rôle "super admin"
router.use(protect, authorize("super admin"));

// GET    /api/users       → Liste tous les utilisateurs
router.get("/", getAllUsers);

// POST   /api/users       → Créer un utilisateur
router.post("/", createUser);

// PUT    /api/users/:id   → Modifier un utilisateur
router.put("/:id", updateUser);

// PATCH  /api/users/:id/status → Activer / Désactiver
router.patch("/:id/status", toggleUserStatus);

export default router;
