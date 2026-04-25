import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Decision from '../models/Decision.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const ameliorationData = [
    // Fonctionnement - Level 2 (Total: 45000)
    { tab: 'fonctionnement', investissement: 20000 },
    { tab: 'fonctionnement', investissement: 25000 },
    
    // Capacité - Level 1 (Total: 15000)
    { tab: 'capacite', investissement: 10000 },
    { tab: 'capacite', investissement: 5000 },
    
    // Efficacité - Level 0 (Total: 8000)
    { tab: 'efficacite', investissement: 8000 },
    
    // Régularité - Level 2 (Total: 30000)
    { tab: 'regularite', investissement: 15000 },
    { tab: 'regularite', investissement: 15000 }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb');
        console.log('✅ MongoDB connecté pour le Seed Améliorations');

        // Nettoyer les anciennes améliorations de test
        await Decision.deleteMany({
            department: 'Qualite',
            category: 'Amelioration'
        });
        console.log('🗑️ Anciennes améliorations supprimées.');

        const toInsert = ameliorationData.map(item => ({
            department: 'Qualite',
            category: 'Amelioration',
            details: item,
            status: 'CONFIRMED',
            createdAt: new Date()
        }));

        await Decision.insertMany(toInsert);
        console.log(`✅ ${toInsert.length} enregistrements d'amélioration insérés avec succès !`);

    } catch (err) {
        console.error('❌ Erreur lors du seed:', err);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 MongoDB déconnecté');
    }
};

seedDB();
