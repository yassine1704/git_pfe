import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Decision from '../models/Decision.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const assurancesData = [
    {
        id: 'incendie',
        section: 'Assurance des locaux',
        name: 'Incendie',
        cost: 1500,
        iconName: 'FaFire',
        iconColor: 'text-orange-600'
    },
    {
        id: 'inondation',
        section: 'Assurance des locaux',
        name: 'Inondation',
        cost: 1200,
        iconName: 'FiDroplet',
        iconColor: 'text-blue-600'
    },
    {
        id: 'vandalisme',
        section: 'Assurance des locaux',
        name: 'Vandalisme',
        cost: 1000,
        iconName: 'FiSettings',
        iconColor: 'text-gray-600'
    },
    {
        id: 'accidents',
        section: 'Assurance Responsabilité Civile',
        name: 'Accidents du travail',
        cost: 2000,
        iconName: 'FiBriefcase',
        iconColor: 'text-amber-700'
    },
    {
        id: 'maladies',
        section: 'Assurance Responsabilité Civile',
        name: 'Maladies professionnelles',
        cost: 1800,
        iconName: 'FiActivity',
        iconColor: 'text-red-500'
    },
    {
        id: 'rh',
        section: 'Assurance des Ressources Humaines',
        name: 'Assurance des Ressources Humaines',
        cost: 2500,
        iconName: 'FiUsers',
        iconColor: 'text-blue-800'
    },
    {
        id: 'prevoyance',
        section: 'Assurance des Ressources Humaines',
        name: 'Assurance prévoyance',
        cost: 1500,
        iconName: 'FiShield',
        iconColor: 'text-blue-700'
    },
    {
        id: 'retraite',
        section: 'Assurance des Ressources Humaines',
        name: 'Assurance retraite',
        cost: 3000,
        iconName: 'FiUser',
        iconColor: 'text-indigo-600'
    }
];

const logicielsData = [
    {
        id: 'crm',
        name: 'CRM',
        cost: 2500,
        iconName: 'FiSettings',
        iconColor: 'text-blue-600'
    },
    {
        id: 'commercial',
        name: 'Commercial',
        cost: 2000,
        iconName: 'FiShoppingCart',
        iconColor: 'text-amber-600'
    },
    {
        id: 'stocks',
        name: 'Gestion des stocks',
        cost: 1500,
        iconName: 'FaFire',
        iconColor: 'text-orange-600'
    },
    {
        id: 'production',
        name: 'Production',
        cost: 3500,
        iconName: 'FiSettings',
        iconColor: 'text-gray-600'
    },
    {
        id: 'rh_logiciel',
        name: 'RH',
        cost: 1800,
        iconName: 'FiUser',
        iconColor: 'text-indigo-600'
    },
    {
        id: 'paie',
        name: 'Paie',
        cost: 1200,
        iconName: 'FiBriefcase',
        iconColor: 'text-amber-700'
    },
    {
        id: 'compta',
        name: 'Comptabilité',
        cost: 2200,
        iconName: 'FaWallet',
        iconColor: 'text-blue-700'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb');
        console.log('✅ MongoDB connecté pour le DB Seed (Assurances & Logiciels)');

        const deletedA = await Decision.deleteMany({
            department: 'Achat',
            category: 'CatalogueAssurance'
        });
        const deletedL = await Decision.deleteMany({
            department: 'Achat',
            category: 'CatalogueLogiciel'
        });
        console.log(`🗑️ Supprimé ${deletedA.deletedCount} assurances existantes.`);
        console.log(`🗑️ Supprimé ${deletedL.deletedCount} logiciels existants.`);

        const assurancesToInsert = assurancesData.map(item => ({
            department: 'Achat',
            category: 'CatalogueAssurance',
            details: item,
            status: 'CONFIRMED'
        }));

        const logicielsToInsert = logicielsData.map(item => ({
            department: 'Achat',
            category: 'CatalogueLogiciel',
            details: item,
            status: 'CONFIRMED'
        }));

        await Decision.insertMany([...assurancesToInsert, ...logicielsToInsert]);
        
        console.log(`✅ MongoDB Seed : ${assurancesToInsert.length} Assurances et ${logicielsToInsert.length} Logiciels insérés !`);

    } catch (err) {
        console.error('❌ Erreur lors du seed:', err);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 MongoDB déconnecté');
    }
};

seedDB();
