import Article from "../../models/SuperAdmin/article.js";
import Gamme from "../../models/SuperAdmin/gamme.js";
import Game from "../../models/SuperAdmin/Game.js";
import mongoose from "mongoose";



const validateImageType = (mimetype) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  return allowedTypes.includes(mimetype);
};

const generateUniqueFileName = (originalName) => {
  return Date.now() + '-' + originalName;
};

export const createArticleWithGammes = async (req, res) => {
  try {
    if (!req.files || req.files.length !== 3) {
      throw new Error(`Trois images sont requises (reçu: ${req.files?.length || 0})`);
    }

    const { nom, description } = req.body;
    let gammesData;
    try {
      gammesData = JSON.parse(req.body.gammes);
    } catch (error) {
      throw new Error(`Format des gammes invalide: ${error.message}`);
    }

    if (!nom || !description) {
      throw new Error('Le nom et la description sont requis');
    }

    if (!Array.isArray(gammesData) || gammesData.length !== 3) {
      throw new Error('Trois gammes sont requises');
    }

    const article = new Article({
      nom: nom.trim(),
      description: description.trim()
    });
    await article.save();

    const createdGammes = [];
    for (let i = 0; i < gammesData.length; i++) {
      const gammeData = gammesData[i];
      const file = req.files[i];
      if (!file || !file.buffer) {
        throw new Error(`Image manquante pour la gamme ${gammeData.typeGamme}`);
      }

      const gamme = new Gamme({
        articleId: article._id,
        typeGamme: gammeData.typeGamme,
        dimension: gammeData.dimension,
        prixMoyenDepart: gammeData.prixMoyenDepart,
        limitePsychologique: gammeData.limitePsychologique,
        image: {
          data: file.buffer,
          contentType: file.mimetype,
          filename: file.originalname
        }
      });

      await gamme.save();
      createdGammes.push(gamme);
    }

    res.status(201).json({
      success: true,
      message: 'Article et gammes créés avec succès',
      data: { article, gammes: createdGammes }
    });
  } catch (error) {
    console.error('Erreur création article:', error);
    if (error.articleId) {
      try {
        await Article.findByIdAndDelete(error.articleId);
      } catch (deleteError) {
        console.error('Erreur suppression article:', deleteError);
      }
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la création'
    });
  }
};

export const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().lean();
    res.status(200).json({
      success: true,
      data: articles
    });
  } catch (error) {
    console.error('Erreur récupération articles:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

export const getAllArticlesWithGammes = async (req, res) => {
  try {
    const articles = await Article.find().lean();

    const articlesWithGammes = await Promise.all(
      articles.map(async (article) => {
        const gammes = await Gamme.find({ articleId: article._id }).lean();
        return {
          ...article,
          gammes: gammes.map(gamme => ({
            ...gamme,
            image: gamme.image ? {
              ...gamme.image,
              data: gamme.image.data.toString('base64')
            } : null
          }))
        };
      })
    );

    res.status(200).json({
      success: true,
      data: articlesWithGammes
    });
  } catch (error) {
    console.error('Erreur récupération articles avec gammes:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

export const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'ID d\'article invalide' });
    }

    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article non trouvé' });
    }

    res.status(200).json({ success: true, data: article });
  } catch (error) {
    console.error('Erreur récupération article:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur', error: error.message });
  }
};

export const getArticleWithGammes = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'ID d\'article invalide' });
    }

    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article non trouvé' });
    }

    const gammes = await Gamme.find({ articleId: id });

    const gammesWithBase64 = gammes.map(gamme => ({
      ...gamme.toObject(),
      image: gamme.image ? { ...gamme.image, data: gamme.image.data.toString('base64') } : null
    }));

    res.status(200).json({
      success: true,
      data: { article, gammes: gammesWithBase64 }
    });
  } catch (error) {
    console.error('Erreur récupération article:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur', error: error.message });
  }
};

export const updateArticleWithGammes = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, description } = req.body;
    let gammesData;

    try {
      gammesData = JSON.parse(req.body.gammes);
    } catch (error) {
      throw new Error(`Format des gammes invalide: ${error.message}`);
    }

    const article = await Article.findByIdAndUpdate(
      id,
      { nom: nom.trim(), description: description.trim() },
      { new: true }
    );

    if (!article) throw new Error('Article non trouvé');

    for (let i = 0; i < gammesData.length; i++) {
      const gammeData = gammesData[i];
      const file = req.files ? req.files[i] : null;

      const updateData = {
        dimension: gammeData.dimension,
        prixMoyenDepart: gammeData.prixMoyenDepart,
        limitePsychologique: gammeData.limitePsychologique
      };

      if (file) {
        updateData.image = {
          data: file.buffer,
          contentType: file.mimetype,
          filename: file.originalname
        };
      }

      await Gamme.findOneAndUpdate(
        { articleId: id, typeGamme: gammeData.typeGamme },
        updateData,
        { new: true }
      );
    }

    res.status(200).json({ success: true, message: 'Article et gammes mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur mise à jour article:', error);
    res.status(500).json({ success: false, message: error.message || 'Erreur lors de la mise à jour' });
  }
};

export const deleteArticleWithGammes = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ID d'article invalide",
      });
    }

    // ✅ Check if article is used in a game
    const gameUsingArticle = await Game.findOne({ produitId: id });
    if (gameUsingArticle) {
      return res.status(400).json({
        success: false,
        message: "Impossible de supprimer cet article : il est utilisé dans un jeu.",
      });
    }

    // ✅ Check article exists FIRST
    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article non trouvé",
      });
    }

    // ✅ Delete gammes linked to article
    await Gamme.deleteMany({ article: id });

    // ✅ Delete article
    await Article.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Article et ses gammes supprimés avec succès",
    });

  } catch (error) {
    console.error("Erreur suppression article:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression",
    });
  }
};
export const checkArticleExists = async (req, res) => {
  try {
    const { nom } = req.body;

    const existingArticle = await Article.findOne({ nom: { $regex: new RegExp(`^${nom}$`, 'i') } });

    if (existingArticle) {
      return res.status(200).json({ exists: true, message: 'Un article avec ce nom existe déjà' });
    }

    return res.status(200).json({ exists: false, message: 'Nom d\'article disponible' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erreur lors de la vérification de l\'article' });
  }
};
