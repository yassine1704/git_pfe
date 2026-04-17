import mongoose from 'mongoose';

const PlayerDecisionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true,
        unique: true
    },
    strategie: {
        globale: { type: String, default: 'Non définie' },
        business: { type: String, default: 'Non définie' },
        rse: { type: [String], default: [] }
    },
    production: {
        quantiteProduire: { type: Number, default: 0 },
        fournisseurEnergie: { type: String, default: 'Gaz' },
        composant1: { type: String, default: 'NRK' },
        composant2: { type: String, default: 'NRK' },
        emballage: { type: String, default: 'NRK' },
        besoinsAchat: {
            atelier1: {
                composant1: { type: Number, default: 0 },
                composant2: { type: Number, default: 0 },
                emballages: { type: Number, default: 0 }
            },
            atelier2: {
                composant1: { type: Number, default: 0 },
                composant2: { type: Number, default: 0 },
                emballages: { type: Number, default: 0 }
            },
            atelier3: {
                composant1: { type: Number, default: 0 },
                composant2: { type: Number, default: 0 },
                emballages: { type: Number, default: 0 }
            }
        },
        gestionMachines: {
            machinesInstallees: [{
                categorie: { type: String, enum: ['BAE', 'BAM', 'BAH'], default: 'BAE' },
                nom: { type: String },
                etat: { type: Number, default: 100 },
                trimestresUtilisation: { type: Number, default: 0 }
            }],
            actions: [{
                typeAction: { type: String, enum: ['ACHAT', 'VENTE', 'REPARATION'] },
                categorie: { type: String },
                nom: { type: String },
                fournisseurDetails: {
                    typeFournisseur: { type: String },
                    quantite: { type: Number },
                    prixUnitaire: { type: Number },
                    modalitePaiement: { type: String },
                    delaisLivraison: { type: Number },
                    tempsMiseEnPlace: { type: Number }
                },
                date: { type: Date, default: Date.now }
            }]
        }
    },
    rh: {
        salaireOuvrier: { type: Number, default: 0 },
        nbOuvriers: { type: Number, default: 0 },
        budgetFormation: { type: Number, default: 0 },
        nbCommerciaux: { type: Number, default: 0 },
        commissionVente: { type: Number, default: 0 },
        budgetFidelisation: { type: Number, default: 0 },
        salaireComptable: { type: Number, default: 0 },
        besoinsRecrutement: {
            atelier1: {
                ouvriers: { type: Number, default: 0 },
                chefsAteliers: { type: Number, default: 0 },
                niveauCompetenceOuvriers: { type: String, default: 'INTERVALE (3)' },
                niveauCompetenceChefs: { type: String, default: 'INTERVALE (3)' }
            },
            atelier2: {
                ouvriers: { type: Number, default: 0 },
                chefsAteliers: { type: Number, default: 0 },
                niveauCompetenceOuvriers: { type: String, default: 'INTERVALE (3)' },
                niveauCompetenceChefs: { type: String, default: 'INTERVALE (3)' }
            },
            atelier3: {
                ouvriers: { type: Number, default: 0 },
                chefsAteliers: { type: Number, default: 0 },
                niveauCompetenceOuvriers: { type: String, default: 'INTERVALE (3)' },
                niveauCompetenceChefs: { type: String, default: 'INTERVALE (3)' }
            }
        }
    },
    qualite: {
        certificatesBudget: { type: Number, default: 0 }
    },
    rd: {
        rdInvestment: { type: Number, default: 0 }
    },
    logistique: {
        espaceStockage: { type: Number, default: 0 },
        espaceAdministration: { type: Number, default: 0 },
        espaceUsine: { type: Number, default: 0 },
        espaceLibre: { type: Number, default: 0 }
    },
    marketing: {
        marqueName: { type: String, default: '' },
        logoUrl: { type: String, default: '' },
        budgetTier: { type: String, enum: ['bas', 'moyenne', 'haut'], default: 'bas' },
        selectedCampaigns: { type: Array, default: [] },
        totalMonthlyCost: { type: Number, default: 0 },
        nbPetitsPanneaux: { type: Number, default: 0 },
        nbGrandsPanneaux: { type: Number, default: 0 },
        nbPassageTV: { type: Number, default: 0 },
        prixVente: { type: Number, default: 0 },
        budgetPromotion: { type: Number, default: 0 },
        pointVente: { type: String, default: 'National' }
    },
    comptabilite: {
        duree: { type: Number, default: 0 },
        montant: { type: Number, default: 0 },
        interetsEmprunt: { type: Number, default: 0 }
    },
    achat: {
        budgetAchat: { type: Number, default: 0 },
        nbFournisseurs: { type: Number, default: 0 },
        delaiLivraison: { type: Number, default: 0 }
    },
    directionCommerciale: {
        recrutement: {
            effectif: { type: Number, default: 0 },
            qualification: { type: String, default: '' },
            zoneAffectation: { type: String, default: '' },
            formation: { type: String, default: '' }
        },
        departementCommerciale: {
            gamme: { type: String, default: 'Moyenne gamme' },
            zones: { type: [String], default: [] },
            objectifVente: { type: Number, default: 0 },
            prixUnite: { type: Number, default: 0 },
            paiement: {
                comptant: { type: Number, default: 0 },
                trimestre2: { type: Number, default: 0 },
                trimestre3: { type: Number, default: 0 }
            },
            lots: { type: Number, default: 0 },
            argumentsCommerciaux: { type: [String], default: [] }
        },
        forceDeVente: {
            gamme: { type: String, default: 'Moyenne gamme' },
            zones: { type: [String], default: [] },
            nombreCommerciaux: { type: Number, default: 0 },
            objectifVenteParCommercial: { type: Number, default: 0 },
            salaire: { type: Number, default: 0 },
            commissionSurVente: { type: Number, default: 0 },
            budgetFidelisation: { type: Number, default: 0 },
            avantages: {
                voiture: { type: Boolean, default: false },
                typeVoiture: { type: [String], default: [] },
                indemniteDeplacement: { type: Boolean, default: false }
            },
            formations: { type: [String], default: [] }
        }
    },
    bourse: {
        entreprises: {
            nature: { type: String, enum: ['vendre', 'acheter'], default: 'vendre' },
            nbActions: { type: Number, default: 0 },
            prixUnitaire: { type: Number, default: 0 },
            tauxDividendes: { type: Number, default: 0 }
        },
        fournisseurs: {
            nature: { type: String, enum: ['vendre', 'acheter'], default: 'vendre' },
            nbActions: { type: Number, default: 0 },
            prixUnitaire: { type: Number, default: 0 },
            tauxDividendes: { type: Number, default: 0 }
        },
        startups: {
            nature: { type: String, enum: ['vendre', 'acheter'], default: 'vendre' },
            nbActions: { type: Number, default: 0 },
            prixUnitaire: { type: Number, default: 0 },
            tauxDividendes: { type: Number, default: 0 }
        }
    }
}, { timestamps: true });

export default mongoose.model('PlayerDecision', PlayerDecisionSchema);
