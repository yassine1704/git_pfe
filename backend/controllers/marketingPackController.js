import MarketingPack from '../models/MarketingPack.js';

export const getMarketingPacks = async (req, res) => {
  try {
    const { tier } = req.query;
    const query = tier ? { budgetTier: tier } : {};
    
    const packs = await MarketingPack.find(query);
    
    res.status(200).json({
      success: true,
      count: packs.length,
      data: packs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des packs marketing',
      error: error.message
    });
  }
};

export const createMarketingPack = async (req, res) => {
  try {
    const pack = await MarketingPack.create(req.body);
    res.status(201).json({
      success: true,
      data: pack
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la création du pack',
      error: error.message
    });
  }
};
