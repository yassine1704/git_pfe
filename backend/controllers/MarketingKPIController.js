import { calculateAllMarketingKPIs } from '../utils/MarketingKPICalculator.js';
import Decision from '../models/Decision.js';

/**
 * Calculate KPIs from request body data
 */
export const calculateKPIs = async (req, res) => {
  try {
    const { 
      selectedCampaigns, 
      marketingData, 
      organizationCosts, 
      totalRevenue 
    } = req.body;

    if (!selectedCampaigns || !Array.isArray(selectedCampaigns)) {
      return res.status(400).json({
        success: false,
        message: 'selectedCampaigns est requis et doit être un tableau'
      });
    }

    const decision = {
      selectedCampaigns,
      marketingData: marketingData || {}
    };

    const kpis = calculateAllMarketingKPIs(
      decision,
      organizationCosts || {},
      totalRevenue || 0
    );

    res.status(200).json({
      success: true,
      data: kpis
    });
  } catch (error) {
    console.error('Erreur calcul KPIs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get KPIs for a specific decision
 */
export const getDecisionKPIs = async (req, res) => {
  try {
    const { decisionId } = req.params;

    const decision = await Decision.findById(decisionId);

    if (!decision) {
      return res.status(404).json({
        success: false,
        message: 'Décision non trouvée'
      });
    }

    // Return stored KPIs or calculate fresh ones
    const kpis = decision.calculatedKPIs || calculateAllMarketingKPIs(decision);

    res.status(200).json({
      success: true,
      data: {
        decisionId: decision._id,
        kpis,
        calculatedAt: decision.updatedAt
      }
    });
  } catch (error) {
    console.error('Erreur récupération KPIs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Compare KPIs across multiple decisions
 */
export const compareKPIs = async (req, res) => {
  try {
    const { decisionIds } = req.body;

    if (!Array.isArray(decisionIds) || decisionIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'decisionIds doit être un tableau non vide'
      });
    }

    const decisions = await Decision.find({
      _id: { $in: decisionIds },
      department: 'Marketing'
    });

    const comparisons = decisions.map(decision => ({
      decisionId: decision._id,
      brandName: decision.brandName,
      budgetTier: decision.budgetTier,
      kpis: decision.calculatedKPIs || calculateAllMarketingKPIs(decision)
    }));

    res.status(200).json({
      success: true,
      data: comparisons
    });
  } catch (error) {
    console.error('Erreur comparaison KPIs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get KPI benchmarks by budget tier
 */
export const getKPIBenchmarks = async (req, res) => {
  try {
    const { budgetTier, gameId } = req.query;

    const filter = {};
    if (budgetTier) filter.budgetTier = budgetTier;
    if (gameId) filter.gameId = gameId;

    const decisions = await Decision.find({ ...filter, department: 'Marketing' });

    if (decisions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aucune décision trouvée pour calculer les benchmarks'
      });
    }

    // Calculate average KPIs
    const kpiKeys = Object.keys(decisions[0].calculatedKPIs || {});
    const benchmarks = {};

    kpiKeys.forEach(key => {
      const values = decisions
        .map(d => d.calculatedKPIs?.[key])
        .filter(v => v !== undefined && v !== null);
      
      if (values.length > 0) {
        benchmarks[key] = {
          avg: values.reduce((sum, v) => sum + v, 0) / values.length,
          min: Math.min(...values),
          max: Math.max(...values),
          count: values.length
        };
      }
    });

    res.status(200).json({
      success: true,
      data: {
        budgetTier: budgetTier || 'all',
        benchmarks
      }
    });
  } catch (error) {
    console.error('Erreur récupération benchmarks:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};