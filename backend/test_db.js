import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Decision from './models/Decision.js';

dotenv.config();

const testDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to MongoDB");

        const q = await Decision.find({ department: 'Logistique' });
        console.log(`Found ${q.length} Logistique decisions.`);
        q.forEach(d => {
            console.log(`- Category: ${d.category}, Name: ${d.details?.name || d.details?.truckName || 'N/A'}`);
        });

        process.exit();
    } catch (error) {
        console.error('Error connecting to DB:', error);
        process.exit(1);
    }
};

testDB();
