import Decision from '../models/Decision.js';
import PlayerDecision from '../models/PlayerDecision.js';
import { calculateAllMarketingKPIs } from '../utils/MarketingKPICalculator.js';

export const createOrUpdateDecision = async (req, res) => {
  try {
    const { userId } = req.body;
    // Update current round state in PlayerDecision
    let playerDecision = await PlayerDecision.findOne({ userId });

    if (!playerDecision) {
      playerDecision = new PlayerDecision({ userId });
    }

    // Helper to calculate metrics from selected campaigns
    const calculateMarketingMetrics = (campaigns) => {
      let petPan = 0;
      let grPan = 0;
      let tvPass = 0;

      campaigns.forEach(c => {
        // Find count pattern like (5x) or (10x)
        const details = c.details || c.detailsPacks || '';
        const category = c.category || c.category || '';
        const match = details.match(/\((\d+)x\)/);
        const count = match ? parseInt(match[1]) : 1;

        if (category === 'TV') {
          tvPass += count;
        } else if (category.includes('Affichage')) {
          const isLarge = details.toLowerCase().includes('billboard') ||
            details.toLowerCase().includes('géant') ||
            details.toLowerCase().includes('giant');
          if (isLarge) {
            grPan += count;
          } else {
            petPan += count;
          }
        }
      });

      return { petPan, grPan, tvPass };
    };

    const metrics = calculateMarketingMetrics(req.body.selectedCampaigns || playerDecision.marketing.selectedCampaigns || []);

    // Map new fields to PlayerDecision marketing sub-object
    // We handle both req.body.marketingData (for status patch) and direct fields (for draft post)
    playerDecision.marketing = {
      ...playerDecision.marketing.toObject(),
      marqueName: req.body.marketingData?.marqueName || req.body.brandName || playerDecision.marketing.marqueName || '',
      logoUrl: req.body.marketingData?.logoUrl || req.body.logo || playerDecision.marketing.logoUrl || '',
      budgetTier: req.body.budgetTier || playerDecision.marketing.budgetTier || 'bas',
      selectedCampaigns: req.body.selectedCampaigns || playerDecision.marketing.selectedCampaigns || [],
      totalMonthlyCost: req.body.totalMonthlyCost || playerDecision.marketing.totalMonthlyCost || 0,
      nbPetitsPanneaux: metrics.petPan,
      nbGrandsPanneaux: metrics.grPan,
      nbPassageTV: metrics.tvPass
    };

    await playerDecision.save();

    return res.status(200).json({
      success: true,
      message: 'Décision marketing mise à jour dans le profil joueur',
      data: playerDecision.marketing
    });
  } catch (error) {
    console.error('Erreur création/mise à jour décision marketing:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const getDecisions = async (req, res) => {
  try {
    const { gameId, userId } = req.query;
    const filter = { department: 'Marketing' };

    if (gameId) filter.gameId = gameId; // Note: Decision model might not have gameId if not in schema
    if (userId) filter.userId = userId;
    // ... we might need to update Decision schema to include gameId/roundId if they are important

    const decisions = await Decision.find(filter)
      .sort('-createdAt')
      .populate('userId', 'name email');

    res.status(200).json({
      success: true,
      count: decisions.length,
      data: decisions
    });
  } catch (error) {
    console.error('Erreur récupération décisions:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get single marketing decision by ID
 */
export const getDecision = async (req, res) => {
  try {
    const decision = await Decision.findById(req.params.id)
      .populate('userId', 'name email');

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision marketing non trouvée'
      });
    }

    res.status(200).json({
      success: true,
      data: decision
    });
  } catch (error) {
    console.error('Erreur récupération décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get decision by user and round
 */
export const getDecisionByUserAndRound = async (req, res) => {
  try {
    const { userId } = req.params;

    const decision = await Decision.findOne({
      userId,
      department: 'Marketing',
      status: 'CONFIRMED'
    })
      .populate('userId', 'name email');

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Aucune décision trouvée pour cet utilisateur'
      });
    }

    res.status(200).json({
      success: true,
      data: decision
    });
  } catch (error) {
    console.error('Erreur récupération décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Update decision status
 */
export const updateStatus = async (req, res) => {
  try {
    const { userId } = req.body; // In a real app, this would come from req.user
    const { status, decisionDetails } = req.body;

    if (status === 'confirmed') {
      // Log to the unified Decision collection
      const newDecision = new Decision({
        department: 'Marketing',
        category: 'MarketingStrategy',
        userId: userId,
        details: decisionDetails,
        status: 'CONFIRMED'
      });
      await newDecision.save();

      // Also ensure PlayerDecision is updated with this final cost/count for the sidebar

      const calculateMarketingMetrics = (campaigns) => {
        let petPan = 0;
        let grPan = 0;
        let tvPass = 0;
        campaigns.forEach(c => {
          const details = c.details || c.detailsPacks || '';
          const category = c.category || c.category || '';
          const match = details.match(/\((\d+)x\)/);
          const count = match ? parseInt(match[1]) : 1;
          if (category === 'TV') {
            tvPass += count;
          } else if (category.includes('Affichage')) {
            const isLarge = details.toLowerCase().includes('billboard') || details.toLowerCase().includes('géant');
            if (isLarge) grPan += count;
            else petPan += count;
          }
        });
        return { petPan, grPan, tvPass };
      };

      const metrics = calculateMarketingMetrics(decisionDetails.selectedCampaigns || []);

      await PlayerDecision.findOneAndUpdate(
        { userId },
        {
          $set: {
            'marketing.totalMonthlyCost': decisionDetails.totalMonthlyCost,
            'marketing.selectedCampaigns': decisionDetails.selectedCampaigns,
            'marketing.marqueName': decisionDetails.marketingData?.marqueName || '',
            'marketing.logoUrl': decisionDetails.marketingData?.logoUrl || '',
            'marketing.budgetTier': decisionDetails.budgetTier || 'bas',
            'marketing.nbPetitsPanneaux': metrics.petPan,
            'marketing.nbGrandsPanneaux': metrics.grPan,
            'marketing.nbPassageTV': metrics.tvPass
          }
        }
      );
    }

    res.status(200).json({
      success: true,
      message: status === 'confirmed' ? 'Décision marketing confirmée et archivée' : 'Statut mis à jour'
    });
  } catch (error) {
    console.error('Erreur mise à jour statut:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Delete marketing decision
 */
export const deleteDecision = async (req, res) => {
  try {
    const { id } = req.params;

    const decision = await Decision.findById(id);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    await Decision.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Décision supprimée avec succès'
    });
  } catch (error) {
    console.error('Erreur suppression décision:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get decision statistics
 */
export const getDecisionStats = async (req, res) => {
  try {
    const stats = await Decision.aggregate([
      { $match: { department: 'Marketing' } },
      {
        $group: {
          _id: '$details.budgetTier',
          count: { $sum: 1 },
          avgMonthlyCost: { $avg: '$details.totalMonthlyCost' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Erreur récupération statistiques:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Recalculate KPIs for a decision
 */
export const recalculateKPIs = async (req, res) => {
  try {
    const { id } = req.params;
    const { organizationCosts, totalRevenue } = req.body;

    const decision = await Decision.findById(id);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    const kpis = calculateAllMarketingKPIs(
      decision,
      organizationCosts || {},
      totalRevenue || 0
    );

    decision.calculatedKPIs = kpis;
    await decision.save();

    res.status(200).json({
      success: true,
      message: 'KPIs recalculés avec succès',
      data: {
        decision,
        kpis
      }
    });
  } catch (error) {
    console.error('Erreur recalcul KPIs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};