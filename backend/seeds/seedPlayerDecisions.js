import mongoose from "mongoose";
import dotenv from "dotenv";
import PlayerDecision from "../models/PlayerDecision.js";
import Users from "../models/Users.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedPlayerDecisions = async () => {
    try {
        await connectDB();

        // Emails of the users we seeded earlier
        const emails = ["joueur@gmail.com", "admin@gmail.com", "superadmin@gmail.com"];
        
        for (const email of emails) {
            const user = await Users.findOne({ email });
            if (!user) {
                console.log(`User not found: ${email}`);
                continue;
            }

            const existingDecision = await PlayerDecision.findOne({ userId: user._id });
            if (existingDecision) {
                console.log(`Decisions already exist for user: ${email}`);
                continue;
            }

            const dummyData = {
                userId: user._id,
                production: {
                    quantiteProduire: 40,
                    fournisseurEnergie: 'Gaz',
                    fournisseurMatierePremiere: 'NRK'
                },
                rh: {
                    salaireOuvrier: 500,
                    nbOuvriers: 10,
                    budgetFormation: 3000,
                    nbCommerciaux: 1,
                    commissionVente: 10,
                    budgetFidelisation: 200,
                    salaireComptable: 3000
                },
                qualite: {
                    certificatesBudget: 40
                },
                rd: {
                    rdInvestment: 2
                },
                logistique: {
                    espaceStockage: 299,
                    espaceAdministration: 297,
                    espaceUsine: 360,
                    espaceLibre: 44
                },
                marketing: {
                    nbPetitsPanneaux: 2,
                    nbGrandsPanneaux: 1,
                    nbPassagesTV: 0,
                    budgetMarketing: 300
                },
                comptabilite: {
                    duree: 10,
                    montant: 5000,
                    interetsEmprunt: 0
                },
                achat: {
                    budgetAchat: 2000,
                    nbFournisseurs: 3,
                    delaiLivraison: 5
                },
                directionCommerciale: {
                    prixVente: 120,
                    previsionVentes: 500,
                    budgetServiceCommercial: 1500
                }
            };

            await new PlayerDecision(dummyData).save();
            console.log(`Player decisions seeded for user: ${email}`);
        }

        console.log("Player decisions seeding completed!");
        process.exit();
    } catch (error) {
        console.error("Error seeding player decisions:", error);
        process.exit(1);
    }
};

seedPlayerDecisions();
