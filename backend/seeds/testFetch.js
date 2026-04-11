import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Decision from '../models/Decision.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const testFetch = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const entries = await Decision.find({ 
            department: 'Achat', 
            category: 'CatalogueLogiciel' 
        });
        
        console.log("Found entries:", entries.length);
        if (entries.length > 0) {
            console.log("First entry raw:", entries[0]);
            console.log("First entry details:", entries[0].details);
            console.log("Trying to spread details:", { ...entries[0].details });
            console.log("Trying toObject().details:", { ...entries[0].toObject().details });
        }
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
};

testFetch();
