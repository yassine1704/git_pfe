import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Banque from '../models/Banque.js';

dotenv.config({ path: '../.env' });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mydb';

const banques = [
    {
        nom: "Banque Nationale (B1)",
        montant: 50000,
        dureeRemboursement: 60,
        tauxInteretMinimal: 7.5,
        delaisGrace: 6,
        dureeEtudeDossier: 15,
        MaximumPret: 200000,
        minimumApport: 10,
        image: `${process.env.APP_URL}/images/banque1.png`
    },
    {
        nom: "Banque Centrale (B2)",
        montant: 80000,
        dureeRemboursement: 72,
        tauxInteretMinimal: 6.8,
        delaisGrace: 12,
        dureeEtudeDossier: 30,
        MaximumPret: 500000,
        minimumApport: 20,
        image: `${process.env.APP_URL}/images/banque2.png`
    },
    {
        nom: "Banque d'Investissement (B3)",
        montant: 120000,
        dureeRemboursement: 84,
        tauxInteretMinimal: 8.5,
        delaisGrace: 3,
        dureeEtudeDossier: 7,
        MaximumPret: 100000,
        minimumApport: 5,
        image: `${process.env.APP_URL}/images/banque3.png`
    }
];

const seedBanques = async () => {
    try {
        console.log('Connexion à MongoDB...');
        await mongoose.connect(MONGO_URI);
        
        console.log('Suppression des anciennes banques...');
        await Banque.deleteMany({});
        
        console.log('Insertion des 3 banques...');
        await Banque.insertMany(banques);
        
        console.log('✅ Succès! 3 banques ont été insérées.');
        process.exit(0);
    } catch (error) {
        console.error('Erreur lors de l\'insertion des banques:', error);
        process.exit(1);
    }
};

seedBanques();
