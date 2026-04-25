import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config({ path: '../.env' });

const restoreDecisions = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connecté à MongoDB.');

        // Read the JSON file
        const dataPath = new URL('./restored_data.json', import.meta.url);
        if (!fs.existsSync(dataPath)) {
            console.error('Erreur : Le fichier restored_data.json est introuvable dans le dossier seeds.');
            process.exit(1);
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        console.log(`Chargement de ${data.length} documents à restaurer...`);

        const collection = mongoose.connection.db.collection('decisions');

        // Convert MongoDB specific types back to proper objects
        const processedData = data.flat().map(doc => {
            const newDoc = { ...doc };
            
            if (newDoc._id && newDoc._id.$oid) {
                newDoc._id = new mongoose.Types.ObjectId(newDoc._id.$oid);
            }
            if (newDoc.userId && newDoc.userId.$oid) {
                newDoc.userId = new mongoose.Types.ObjectId(newDoc.userId.$oid);
            }
            if (newDoc.createdAt && newDoc.createdAt.$date) {
                newDoc.createdAt = new Date(newDoc.createdAt.$date);
            }
            if (newDoc.updatedAt && newDoc.updatedAt.$date) {
                newDoc.updatedAt = new Date(newDoc.updatedAt.$date);
            }
            
            return newDoc;
        });

        console.log('Nettoyage de la collection decisions pour éviter les conflits...');
        await collection.deleteMany({});

        console.log('Injection des données restaurées...');
        const result = await collection.insertMany(processedData);
        
        console.log(`🎉 Succès : ${result.insertedCount} décisions ont été restaurées avec succès !`);
        process.exit(0);
    } catch (error) {
        console.error('La restauration a échoué :', error);
        process.exit(1);
    }
};

restoreDecisions();
