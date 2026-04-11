import mongoose from 'mongoose';
import dotenv from 'dotenv';
import MarketingPack from '../models/MarketingPack.js';
import campaignData from './campaignData_temp.js';

dotenv.config();

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/mydb'; // Fallback if env not loaded
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await MarketingPack.deleteMany({});
    console.log('Cleared existing marketing packs.');

    const packsToInsert = [];

    // Tiers: bas, moyenne, haut
    for (const [tier, categories] of Object.entries(campaignData)) {
      // Categories: Affichage outdoor, Radio, etc.
      for (const [category, packs] of Object.entries(categories)) {
        for (const p of packs) {
          const packData = {
            budgetTier: tier,
            category: category,
            packName: p['Pack Name'],
            theme: p['Theme'],
            details: p['Détails des packs'],
            panelTypesContent: p['Panel Types & Content'],
            price: p['Total Monthly Price (TND)'],
            coverageRate: p['Average Coverage Rate (%)'],
            notorieteContribution: p['Notoriété Contribution (%)'],
            tauxInteret: p["Taux d'Intérêt (%)"],
            tauxAchat: p["Taux d'Achat (%)"],
            tauxFidelisation: p['Taux de Fidélisation (%)'],
            tauxRecommandation: p['Taux de Recommandation (%)'],
            scoreImage: p['Score Image (/100)'],
            audience: p['Audience'],
            vuesParJour: p['Vues_Ecoutes_Participants_par_jour'],
            expositionsParMois: parseInt(p['Nombre_personnes_exposees_par_mois']) || 0,
            nomFictif: p['Nom_fictif (si applicable)'],
            digitalMetrics: {
              seoVisitors: p['Nombre de Visiteurs Uniques SEO'],
              seaVisitors: p['Nombre de Visiteurs Uniques SEA'],
              socialReferrals: p['Référents Réseaux Sociaux'],
              interactionsPerPost: p['Nombre d\'Interactions par Poste'],
              clicksPerChannel: p['Nombre de Clics par Canal'],
              impressionsPerChannel: p['Nombre d\'Impressions par Canal'],
              seoSeaPositioning: p['Taux Positionnement SEO/SEA (%)'],
              reach: p['Portée (Reach)']
            }
          };
          packsToInsert.push(packData);
        }
      }
    }

    await MarketingPack.insertMany(packsToInsert);
    console.log(`Successfully seeded ${packsToInsert.length} marketing packs!`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
