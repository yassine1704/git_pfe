import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Decision Model Definition (Internal to seeder)
const DecisionSchema = new mongoose.Schema({
    department: { type: String, required: true },
    category: { type: String, required: true },
    details: { type: mongoose.Schema.Types.Mixed, required: true },
    status: { type: String, default: 'CONFIRMED' },
    createdAt: { type: Date, default: Date.now }
});
const Decision = mongoose.models.Decision || mongoose.model('Decision', DecisionSchema);

dotenv.config({ path: path.join(__dirname, '.env') });

const seedCamions = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb';
        console.log(`Connecting to ${uri}...`);
        await mongoose.connect(uri);
        console.log("Connected to MongoDB");

        await Decision.deleteMany({ 
            department: 'Logistique', 
            category: 'TruckResource' 
        });

        const tunisianTrucks = [
            { name: 'Camionette 1', price: 20000, transporteur: 'Ahmed Trabelsi', energie: 'electrique', maintenance: 10, capacite: '50%' },
            { name: 'Camionette 2', price: 25000, transporteur: 'Yassine Ben Salem', energie: 'hybride', maintenance: 15, capacite: '60%' },
            { name: 'Camionette 3', price: 18000, transporteur: 'Mohamed Ghariani', energie: 'carburant', maintenance: 20, capacite: '45%' },
            { name: 'Camionette 4', price: 30000, transporteur: 'Feryel Saidi', energie: 'electrique', maintenance: 8, capacite: '70%' },
            { name: 'Camionette 5', price: 22000, transporteur: 'Sami Khelifi', energie: 'hybride', maintenance: 12, capacite: '55%' },
            { name: 'Camionette 6', price: 27000, transporteur: 'Olfa Mansour', energie: 'carburant', maintenance: 18, capacite: '65%' },
            { name: 'Camionette 7', price: 19500, transporteur: 'Hamza Brahim', energie: 'electrique', maintenance: 11, capacite: '52%' },
            { name: 'Camionette 8', price: 32000, transporteur: 'Riadh Jlassi', energie: 'hybride', maintenance: 14, capacite: '75%' },
            { name: 'Camionette 9', price: 21000, transporteur: 'Ameni Dridi', energie: 'carburant', maintenance: 16, capacite: '58%' },
            { name: 'Camionette 10', price: 28500, transporteur: 'Wajdi Bouaziz', energie: 'electrique', maintenance: 9, capacite: '68%' },
            { name: 'Camionette 11', price: 23000, transporteur: 'Zied Ayari', energie: 'hybride', maintenance: 13, capacite: '62%' },
            { name: 'Camionette 12', price: 26000, transporteur: 'Ines Ghrab', energie: 'carburant', maintenance: 17, capacite: '64%' }
        ];

        const trucksToInsert = tunisianTrucks.map(truck => ({
            department: 'Logistique',
            category: 'TruckResource',
            details: truck,
            status: 'CONFIRMED'
        }));

        await Decision.insertMany(trucksToInsert);

        console.log(`✅ ${tunisianTrucks.length} Camionettes insérées avec succès!`);
        process.exit();
    } catch (error) {
        console.error('Error seeding trucks:', error);
        process.exit(1);
    }
};

seedCamions();
