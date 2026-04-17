import express from "express";
const router = express.Router();
import validateEmprunt from "../middlewares/validateEmprunt.js";
import { protect } from "../middlewares/auth.js";
import { creerEmprunt, getAllEmprunts, marquerCommeRembourse } from "../controllers/empruntController.js";

router.post("/", protect, validateEmprunt, creerEmprunt);
router.get("/", protect, getAllEmprunts); // Also protecting GET for privacy
router.patch("/:id/rembourse", protect, marquerCommeRembourse);

export default router;
