import Users from "../models/Users.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { registerValidation, loginValidation } from "../middlewares/AuthValidation.js";

// Register a new user and auto-login
export const registerUser = async (req, res) => {
    const { error } = registerValidation(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const existingUser = await Users.findOne({ email: req.body.email });
        if (existingUser) return res.status(400).json({ message: "Utilisateur déjà existant" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        const newUser = new Users({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            telephone: req.body.telephone,
            role: req.body.role || "joueur",
        });

        await newUser.save();

        // ✅ Automatically create a token after registration
        const token = jwt.sign(
            { id: newUser._id, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            success: true,
            message: "Utilisateur enregistré avec succès",
            token, // return token directly
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                telephone: newUser.telephone,
                role: newUser.role,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// Login user
export const loginUser = async (req, res) => {
    const { error } = loginValidation(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const user = await Users.findOne({ email: req.body.email }).select("+password");
        if (!user) return res.status(401).json({ message: "Email ou mot de passe incorrect" });

        // Bloquer les comptes désactivés
        if (user.actif === false) {
            return res.status(403).json({ message: "Votre compte a été désactivé. Contactez l'administrateur." });
        }

        const validPassword = await bcrypt.compare(req.body.password, user.password);
        if (!validPassword) return res.status(401).json({ message: "Email ou mot de passe incorrect" });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

        let avatarUrl = null;
        if (user.avatar && user.avatar.data) {
            avatarUrl = `data:${user.avatar.contentType};base64,${user.avatar.data.toString('base64')}`;
        }

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                telephone: user.telephone,
                entreprise: user.entreprise,
                age: user.age,
                genre: user.genre,
                role: user.role,
                actif: user.actif,
                premiereConnexion: user.premiereConnexion,
                avatarUrl: avatarUrl
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// Update user profile info
export const updateProfile = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        user.name = req.body.username || user.name;
        user.email = req.body.email || user.email;
        if (req.body.entreprise !== undefined) user.entreprise = req.body.entreprise;
        if (req.body.age !== undefined) user.age = req.body.age;
        if (req.body.genre !== undefined) user.genre = req.body.genre;
        
        const updatedUser = await user.save();

        res.status(200).json({
            success: true,
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                telephone: updatedUser.telephone,
                entreprise: updatedUser.entreprise,
                age: updatedUser.age,
                genre: updatedUser.genre,
                role: updatedUser.role,
            },
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: "Cet email est déjà pris." });
        }
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// Update user password
export const updatePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword, confirmPassword } = req.body;
        
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "La confirmation du mot de passe ne correspond pas au nouveau mot de passe." });
        }

        const user = await Users.findById(req.user.id).select("+password");
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) return res.status(401).json({ message: "L'ancien mot de passe est incorrect" });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        // Marquer que la première connexion est terminée
        user.premiereConnexion = false;
        await user.save();

        res.status(200).json({ success: true, message: "Mot de passe mis à jour avec succès" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};

// Upload Avatar
export const uploadAvatar = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Veuillez fournir une image." });
        }

        const user = await Users.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        user.avatar = {
            data: req.file.buffer,
            contentType: req.file.mimetype
        };

        const updatedUser = await user.save();
        
        const avatarUrl = `data:${updatedUser.avatar.contentType};base64,${updatedUser.avatar.data.toString('base64')}`;

        res.status(200).json({
            success: true,
            message: "Avatar mis à jour",
            avatarUrl: avatarUrl
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur", error: err.message });
    }
};
