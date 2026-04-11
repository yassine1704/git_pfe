import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Decision from '../models/Decision.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const infrasData = [
    { infraType: 'Entrepôts', name: 'Dépôt matière première 1' },
    { infraType: 'Entrepôts', name: 'Dépôt matière première 2' },
    { infraType: 'Entrepôts', name: 'Dépôt emballage' },
    { infraType: 'Entrepôts', name: 'Dépôt produits finis' },
    { infraType: 'Ateliers', name: 'Atelier 1' },
    { infraType: 'Ateliers', name: 'Atelier 2' },
    { infraType: 'Ateliers', name: 'Atelier 3' }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb');
        console.log('✅ MongoDB connecté pour le Seed Infrastructures');

        const deleted = await Decision.deleteMany({
            department: 'Logistique',
            category: 'CatalogueInfrastructure'
        });
        console.log(`🗑️ Supprimé ${deleted.deletedCount} infrastructures existantes.`);

        const toInsert = infrasData.map(item => ({
            department: 'Logistique',
            category: 'CatalogueInfrastructure',
            details: item,
            status: 'CONFIRMED'
        }));

        await Decision.insertMany(toInsert);
        
        console.log(`✅ ${toInsert.length} Infrastructures (Logistique) insérées !`);

    } catch (err) {
        console.error('❌ Erreur lors du seed:', err);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 MongoDB déconnecté');
    }
};

seedDB();
