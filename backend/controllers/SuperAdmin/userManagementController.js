import Users from "../../models/Users.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";

// ============================================================
// Générer un mot de passe temporaire lisible
// ============================================================
const generateTempPassword = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#!";
    let password = "";
    const bytes = crypto.randomBytes(10);
    for (let i = 0; i < 10; i++) {
        password += chars[bytes[i] % chars.length];
    }
    return password;
};

// ============================================================
// GET /api/users — Lister tous les utilisateurs (sauf super admin)
// ============================================================
export const getAllUsers = async (req, res) => {
    try {
        const users = await Users.find({ role: { $ne: "super admin" } })
            .select("-password -avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, users });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ============================================================
// POST /api/users — Créer un compte (Admin ou Joueur)
// ============================================================
export const createUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;

        if (!name || !email || !role) {
            return res.status(400).json({ message: "Nom, email et rôle sont obligatoires." });
        }

        if (!["admin", "joueur"].includes(role)) {
            return res.status(400).json({ message: "Rôle invalide. Choisir 'admin' ou 'joueur'." });
        }

        const existingUser = await Users.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(400).json({ message: "Un utilisateur avec cet email existe déjà." });
        }

        // Générer mot de passe temporaire
        const tempPassword = generateTempPassword();
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(tempPassword, salt);

        const newUser = new Users({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role,
            actif: true,
            premiereConnexion: true,
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "Compte créé avec succès.",
            tempPassword, // ⬅ retourné une seule fois pour l'afficher au Super Admin
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                actif: newUser.actif,
                premiereConnexion: newUser.premiereConnexion,
                createdAt: newUser.createdAt,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ============================================================
// PUT /api/users/:id — Modifier un compte (nom, email, rôle)
// ============================================================
export const updateUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;
        const { id } = req.params;

        const user = await Users.findById(id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });

        if (user.role === "super admin") {
            return res.status(403).json({ message: "Impossible de modifier un Super Admin." });
        }

        if (role && !["admin", "joueur"].includes(role)) {
            return res.status(400).json({ message: "Rôle invalide." });
        }

        if (email && email !== user.email) {
            const emailExists = await Users.findOne({ email: email.toLowerCase().trim(), _id: { $ne: id } });
            if (emailExists) return res.status(400).json({ message: "Cet email est déjà utilisé." });
            user.email = email.toLowerCase().trim();
        }

        if (name) user.name = name.trim();
        if (role) user.role = role;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Utilisateur mis à jour avec succès.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                actif: user.actif,
                premiereConnexion: user.premiereConnexion,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// ============================================================
// PATCH /api/users/:id/status — Activer / Désactiver un compte
// ============================================================
export const toggleUserStatus = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await Users.findById(id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });

        if (user.role === "super admin") {
            return res.status(403).json({ message: "Impossible de désactiver un Super Admin." });
        }

        user.actif = !user.actif;
        await user.save();

        res.status(200).json({
            success: true,
            message: `Compte ${user.actif ? "activé" : "désactivé"} avec succès.`,
            actif: user.actif,
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};
