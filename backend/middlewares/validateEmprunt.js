import Banque from "../models/Banque.js";

const validateEmprunt = async (req, res, next) => {
  const { banque, apport } = req.body;

  try {
    const selectedBanque = await Banque.findById(banque);
    if (!selectedBanque) {
      return res.status(404).json({ message: "Banque introuvable" });
    }

    req.selectedBanque = selectedBanque;

    if (apport < selectedBanque.minimumApport) {
      return res.status(400).json({
        message: `Apport insuffisant. Minimum requis : ${selectedBanque.minimumApport}`,
      });
    }

    next();
  } catch (err) {
    console.error("Erreur dans validateEmprunt:", err);
    res.status(500).json({ message: "Erreur serveur dans la validation", error: err });
  }
};

export default validateEmprunt;
