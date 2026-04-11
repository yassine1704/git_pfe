import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Users from "../models/Users.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedUsers = async () => {
    try {
        await connectDB();

        // Clear existing users to avoid duplicates during seeding
        // Caution: Only use this if you want to reset the user list
        // await Users.deleteMany({});

        const password = "123456789";
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const usersData = [
            {
                name: "Joueur One",
                email: "joueur@gmail.com",
                telephone: "11111111",
                password: hashedPassword,
                role: "joueur",
            },
            {
                name: "Admin User",
                email: "admin@gmail.com",
                telephone: "22222222",
                password: hashedPassword,
                role: "admin",
            },
            {
                name: "Super Admin",
                email: "superadmin@gmail.com",
                telephone: "33333333",
                password: hashedPassword,
                role: "super admin",
            },
        ];

        for (const userData of usersData) {
            const existingUser = await Users.findOne({ email: userData.email });
            if (!existingUser) {
                await new Users(userData).save();
                console.log(`User created: ${userData.email}`);
            } else {
                console.log(`User already exists: ${userData.email}`);
            }
        }

        console.log("Seeding completed!");
        process.exit();
    } catch (error) {
        console.error("Error seeding users:", error);
        process.exit(1);
    }
};

seedUsers();
