import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const updateAvatars = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const db = mongoose.connection.db;

        const members = await db.collection('members').find({ avatar: /via\.placeholder\.com/ }).toArray();
        console.log('Members with old avatar:', members.length);

        if (members.length > 0) {
            const result = await db.collection('members').updateMany(
                { avatar: /via\.placeholder\.com/ },
                { $set: { avatar: 'https://ui-avatars.com/api/?name=Employe&background=random&color=fff' } }
            );
            console.log('Updated members:', result.modifiedCount);
        }

        // Also check decisions if they stored avatars
        const decisions = await db.collection('decisions').find({ "details.recruitment.avatar": /via\.placeholder\.com/ }).toArray();
        console.log('Decisions with old avatar:', decisions.length);
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

updateAvatars();
