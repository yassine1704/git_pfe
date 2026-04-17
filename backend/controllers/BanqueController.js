import Banque from '../models/Banque.js';
import { banqueValidation } from '../middlewares/BanqueValidation.js';

export const createBanque = async (req, res) => {
    const { error } = banqueValidation(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const nouvelleBanque = new Banque(req.body);
        await nouvelleBanque.save();
        res.status(201).json({ success: true, data: nouvelleBanque });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
    }
};

export const getAllBanques = async (req, res) => {
    try {
        const banques = await Banque.find();
        res.status(200).json({ success: true, data: banques });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
    }
};

export const getBanqueById = async (req, res) => {
    try {
        const banque = await Banque.findById(req.params.id);
        if (!banque) return res.status(404).json({ message: 'Banque non trouvée' });

        res.status(200).json({ success: true, data: banque });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
    }
};

export const updateBanque = async (req, res) => {
    const { error } = banqueValidation(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const updated = await Banque.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: 'Banque non trouvée' });

        res.status(200).json({ success: true, data: updated });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
    }
};

export const deleteBanque = async (req, res) => {
    try {
        const deleted = await Banque.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Banque non trouvée' });

        res.status(200).json({ success: true, message: 'Banque supprimée avec succès' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
    }
};
