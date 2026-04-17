import Emprunt from "../models/Emprunt.js";
import Decision from "../models/Decision.js";

export const creerEmprunt = async (req, res) => {
  try {
    const { banque, round, apport, paiementAnticipe = 0 } = req.body;
    const userId = req.user._id;

    // 1. Save to specific Emprunt collection
    const nouvelEmprunt = new Emprunt({
      userId,
      banque,
      round,
      apport,
      paiementAnticipe,
      rembourse: false,
    });

    const saved = await nouvelEmprunt.save();

    // 2. Log to global Decision collection (Unification)
    await Decision.create({
      department: 'Banque',
      category: 'Loan_Application',
      userId: userId,
      details: {
        loanId: saved._id,
        banqueId: banque,
        round: round,
        apport: apport,
        paiementAnticipe: paiementAnticipe
      },
      status: 'CONFIRMED'
    });

    res.status(201).json({ message: "Emprunt enregistré avec succès", data: saved });
  } catch (error) {
    console.error("Erreur création emprunt :", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const getAllEmprunts = async (req, res) => {
  try {
    const userId = req.user._id;
    const emprunts = await Emprunt.find({ userId }).populate("banque");
    res.status(200).json({ data: emprunts });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

export const marquerCommeRembourse = async (req, res) => {
  try {
    const empruntId = req.params.id;

    const updated = await Emprunt.findByIdAndUpdate(
      empruntId,
      { rembourse: true },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Emprunt non trouvé" });
    }

    res.json({ message: "Emprunt marqué comme remboursé", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};
