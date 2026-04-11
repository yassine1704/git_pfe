/**
 * Calculate Marketing KPIs based on formulas from documentation
 */

// Channel weights for quality perception (Note de perception qualité produit)
const CHANNEL_WEIGHTS = {
  'Affichage outdoor': 0.10,
  'Affichage indoor': 0.08,
  'Événements exclusifs': 0.15,
  'Magazine en ligne': 0.10,
  'Radio': 0.10,
  'TV': 0.15,
  'Réseaux sociaux - Contenu organique': 0.10,
  'Réseaux sociaux - Contenu sponsorisé': 0.12,
  'Réseaux sociaux - Contenu sponsorisé avec collaboration influenceurs': 0.10,
  'Site web': 0.10,
  'Annuaires professionnels en ligne': 0.05,
  'Salons spécialisés': 0.15,
  'Événements privés': 0.10
};

/**
 * Calculate synergy factor based on number of channels
 */
export function calculateSynergyFactor(numberOfChannels) {
  if (numberOfChannels <= 1) return 1;
  if (numberOfChannels === 2) return 1.1;
  if (numberOfChannels === 3) return 1.15;
  if (numberOfChannels >= 4) return Math.min(1.2, 1 + (0.05 * numberOfChannels));
  return 1;
}

/**
 * 1. Notoriété de la marque (Brand Awareness)
 * Formula: (Σ(Coverage Rate per channel) × Synergy Factor) / Total Target Population × 100
 */
export function calculateNotoriete(campaigns, totalTargetPopulation = 1000000) {
  if (campaigns.length === 0) return 0;
  
  const totalCoverage = campaigns.reduce((sum, campaign) => 
    sum + (campaign.averageCoverageRate || 0), 0
  );
  
  const uniqueChannels = new Set(campaigns.map(c => c.category)).size;
  const synergyFactor = calculateSynergyFactor(uniqueChannels);
  
  const notoriete = (totalCoverage * synergyFactor) / totalTargetPopulation * 100;
  
  return Math.min(notoriete, 100); // Cap at 100%
}

/**
 * 2. Note de perception qualité produit (Quality Perception Score)
 * Formula: Σ(Score Image per channel × Channel Weight) / Σ Channel Weights
 */
export function calculateNotePerceptionQualite(campaigns) {
  if (campaigns.length === 0) return 0;
  
  let weightedSum = 0;
  let totalWeight = 0;
  
  campaigns.forEach(campaign => {
    const weight = CHANNEL_WEIGHTS[campaign.category] || 0.10;
    const score = campaign.scoreImage || 50;
    weightedSum += score * weight;
    totalWeight += weight;
  });
  
  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}

/**
 * 3. Investissement marketing (Marketing Investment)
 * Formula: Σ(Budget per channel × Staff) + Software Costs + Training Costs
 */
export function calculateInvestissementMarketing(campaigns, organizationCosts = {}) {
  const campaignsCost = campaigns.reduce((sum, campaign) => 
    sum + (campaign.totalMonthlyPrice || 0), 0
  );
  
  const softwareCost = organizationCosts.softwareCost || 0;
  const trainingCost = organizationCosts.trainingCost || 0;
  
  return campaignsCost + softwareCost + trainingCost;
}

/**
 * 4. Réputation de la marque (Brand Reputation)
 * Formula: Σ(Positive Reviews - Negative Reviews - SAV Negative Equivalent) / Σ Total Reviews × 100
 */
export function calculateReputation(marketingData) {
  const { 
    positiveReviews = 0, 
    negativeReviews = 0, 
    savAmount = 0, 
    avgSavCost = 100 
  } = marketingData;
  
  // SAV impact (0.5 weight)
  const savNegativeEquivalent = (savAmount / avgSavCost) * 0.5;
  
  const totalReviews = positiveReviews + negativeReviews;
  
  if (totalReviews === 0) return 50; // Neutral if no reviews
  
  const netScore = positiveReviews - negativeReviews - savNegativeEquivalent;
  const reputation = (netScore / totalReviews) * 100;
  
  return Math.max(0, Math.min(100, reputation)); // Clamp between 0-100
}

/**
 * 5. Trafic web / visiteurs uniques (Web Traffic)
 * Formula: Σ(SEO Visitors + SEA Visitors + Social Media Referrals)
 */
export function calculateTraficWeb(marketingData) {
  const { 
    visitorsSeO = 0, 
    visitorsSea = 0, 
    socialMediaReferrals = 0 
  } = marketingData;
  
  return visitorsSeO + visitorsSea + socialMediaReferrals;
}

/**
 * 6. Nombre de leads générés (Number of Leads Generated)
 * Formula: Σ(SMS Leads + Google Ads Leads + Events Leads + Website Leads)
 */
export function calculateNombreLeads(marketingData) {
  const { 
    leadsSMS = 0, 
    leadsGoogleAds = 0, 
    leadsEvents = 0, 
    leadsWebsite = 0 
  } = marketingData;
  
  return leadsSMS + leadsGoogleAds + leadsEvents + leadsWebsite;
}

/**
 * 7. Taux de conversion marketing (Marketing Conversion Rate)
 * Formula: Σ(Conversions per channel) / Σ(Leads per channel) × 100
 */
export function calculateTauxConversion(marketingData) {
  const totalLeads = calculateNombreLeads(marketingData);
  const { conversions = 0 } = marketingData;
  
  if (totalLeads === 0) return 0;
  
  return (conversions / totalLeads) * 100;
}

/**
 * 8. Coût d'acquisition client - CAC (Customer Acquisition Cost)
 * Formula: Total Marketing Investment / Σ(New Customers per channel)
 */
export function calculateCAC(totalInvestment, marketingData) {
  const { conversions = 0 } = marketingData;
  
  if (conversions === 0) return 0;
  
  return totalInvestment / conversions;
}

/**
 * 9. Taux d'engagement réseaux sociaux (Social Media Engagement Rate)
 * Formula: Σ(Interactions: likes, comments, shares) / Σ(Subscribers) × 100
 */
export function calculateTauxEngagement(marketingData) {
  const { 
    socialMediaInteractions = 0, 
    subscribers = 0 
  } = marketingData;
  
  if (subscribers === 0) return 0;
  
  return (socialMediaInteractions / subscribers) * 100;
}

/**
 * 10. Nombre de campagnes menées (Number of Campaigns Run)
 */
export function calculateNombreCampagnes(campaigns) {
  return campaigns.length;
}

/**
 * 11. ROI des campagnes marketing (Marketing Campaigns ROI)
 * Formula: [Σ(Net Gain per campaign) - Total Campaign Cost] / Total Campaign Cost × 100
 */
export function calculateROI(campaigns, totalRevenue = 0) {
  const totalCost = campaigns.reduce((sum, campaign) => 
    sum + (campaign.totalMonthlyPrice || 0), 0
  );
  
  if (totalCost === 0) return 0;
  
  const netGain = totalRevenue - totalCost;
  
  return (netGain / totalCost) * 100;
}

/**
 * 12. Taux de clics - CTR (Click-Through Rate)
 * Formula: Σ(Clicks per channel) / Σ(Impressions per channel) × 100
 */
export function calculateCTR(marketingData) {
  const { clicks = 0, impressions = 0 } = marketingData;
  
  if (impressions === 0) return 0;
  
  return (clicks / impressions) * 100;
}

/**
 * 13. Positionnement SEO / SEA (SEO/SEA Positioning)
 * Formula: Σ(SEO Keyword Positions + SEA Keyword Positions) / Total Tracked Keywords
 */
export function calculatePositionnementSEO(marketingData) {
  const { 
    seoPositionSum = 0, 
    seaPositionSum = 0, 
    trackedKeywords = 1 
  } = marketingData;
  
  return (seoPositionSum + seaPositionSum) / trackedKeywords;
}

/**
 * 14. Taux d'ouverture des emails (Email Open Rate)
 * Formula: Σ(Emails Opened per campaign) / Σ(Emails Sent per campaign) × 100
 */
export function calculateTauxOuvertureEmail(marketingData) {
  const { 
    emailsOpened = 0, 
    emailsSent = 0 
  } = marketingData;
  
  if (emailsSent === 0) return 0;
  
  return (emailsOpened / emailsSent) * 100;
}

/**
 * 15. Nombre de publications (Number of Publications)
 * Formula: Σ(Social Media Posts + Blog Articles)
 */
export function calculateNombrePublications(marketingData) {
  const { numberOfPublications = 0 } = marketingData;
  return numberOfPublications;
}

/**
 * 16. Taux de satisfaction sur l'image de marque (Brand Image Satisfaction Rate)
 * Formula: Σ(Satisfied Customers) / Σ(Surveyed Customers) × 100
 */
export function calculateTauxSatisfaction(marketingData) {
  const { 
    satisfiedCustomers = 0, 
    surveyedCustomers = 0 
  } = marketingData;
  
  if (surveyedCustomers === 0) return 0;
  
  return (satisfiedCustomers / surveyedCustomers) * 100;
}

/**
 * 17. Nombre de partenariats/influenceurs (Number of Partnerships/Influencers)
 * Formula: Σ(Event Partnerships + Influencer Collaborations)
 */
export function calculateNombrePartenariats(marketingData) {
  const { 
    numberOfPartnerships = 0, 
    numberOfInfluencers = 0 
  } = marketingData;
  
  return numberOfPartnerships + numberOfInfluencers;
}

/**
 * 18. Nombre d'études de marché réalisées (Number of Market Studies)
 */
export function calculateNombreEtudesMarche(marketingData) {
  const { numberOfMarketStudies = 0 } = marketingData;
  return numberOfMarketStudies;
}

/**
 * Main function to calculate all KPIs
 */
export function calculateAllMarketingKPIs(decision, organizationCosts = {}, totalRevenue = 0) {
  const { selectedCampaigns, marketingData } = decision;
  
  const totalInvestment = calculateInvestissementMarketing(
    selectedCampaigns, 
    organizationCosts
  );
  
  return {
    notoriete: parseFloat(calculateNotoriete(selectedCampaigns).toFixed(2)),
    notePerceptionQualite: parseFloat(calculateNotePerceptionQualite(selectedCampaigns).toFixed(2)),
    investissementMarketing: parseFloat(totalInvestment.toFixed(2)),
    reputation: parseFloat(calculateReputation(marketingData).toFixed(2)),
    traficWeb: calculateTraficWeb(marketingData),
    nombreLeads: calculateNombreLeads(marketingData),
    tauxConversion: parseFloat(calculateTauxConversion(marketingData).toFixed(2)),
    cac: parseFloat(calculateCAC(totalInvestment, marketingData).toFixed(2)),
    tauxEngagement: parseFloat(calculateTauxEngagement(marketingData).toFixed(2)),
    nombreCampagnes: calculateNombreCampagnes(selectedCampaigns),
    roi: parseFloat(calculateROI(selectedCampaigns, totalRevenue).toFixed(2)),
    ctr: parseFloat(calculateCTR(marketingData).toFixed(2)),
    positionnementSEO: parseFloat(calculatePositionnementSEO(marketingData).toFixed(2)),
    tauxOuvertureEmail: parseFloat(calculateTauxOuvertureEmail(marketingData).toFixed(2)),
    nombrePublications: calculateNombrePublications(marketingData),
    tauxSatisfaction: parseFloat(calculateTauxSatisfaction(marketingData).toFixed(2)),
    nombrePartenariats: calculateNombrePartenariats(marketingData),
    nombreEtudesMarche: calculateNombreEtudesMarche(marketingData)
  };
}