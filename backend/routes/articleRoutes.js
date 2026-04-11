import express from "express";
import multer from "multer";
import * as articleController from "../controllers/SuperAdmin/articleController.js";
import fs from "fs";

const router = express.Router();

const storage = multer.memoryStorage();
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  cb(null, allowedTypes.includes(file.mimetype));
};

const upload = multer({ storage, fileFilter });

router.post('/api/create-with-gammes', upload.array('images', 3), articleController.createArticleWithGammes);
router.get('/api/all-with-gammes', articleController.getAllArticlesWithGammes);
router.get('/api/:id', articleController.getArticleWithGammes);
router.post('/api/check-article', articleController.checkArticleExists);
router.put('/api/update/:id', upload.array('images', 3), articleController.updateArticleWithGammes);
router.delete('/api/delete/:id', articleController.deleteArticleWithGammes);

export default router;
