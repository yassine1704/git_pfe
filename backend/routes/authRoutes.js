import express from "express";
import multer from "multer";
import { registerUser, loginUser, updateProfile, updatePassword, uploadAvatar } from "../controllers/authControllers.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Le fichier doit être une image'));
  }
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/profile", protect, updateProfile);
router.put("/password", protect, updatePassword);
router.post("/avatar", protect, upload.single('image'), uploadAvatar);

export default router;
