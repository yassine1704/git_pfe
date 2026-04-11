import mongoose from "mongoose";
import dotenv from "dotenv";
import PerformanceHistory from "../models/PerformanceHistory.js";
import Users from "../models/Users.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedPerformance = async () => {
    try {
        await connectDB();

        const user = await Users.findOne({ email: "admin@gmail.com" });
        if (!user) {
            console.log("Admin user not found.");
            process.exit(1);
        }

        // Clear existing history to avoid duplicates
        await PerformanceHistory.deleteMany({ userId: user._id });

        const now = new Date();
        const performanceData = [
            {
                userId: user._id,
                turn: 1,
                metrics: { profit: 120, cash: 5000, marketShare: 5, employees: 4, innovations: 0 },
                date: new Date(now.getTime() - 86400000 * 30 * 3) // 3 months ago
            },
            {
                userId: user._id,
                turn: 2,
                metrics: { profit: 210, cash: 4800, marketShare: 8, employees: 5, innovations: 1 },
                date: new Date(now.getTime() - 86400000 * 30 * 2) // 2 months ago
            },
            {
                userId: user._id,
                turn: 3,
                metrics: { profit: 180, cash: 4500, marketShare: 12, employees: 7, innovations: 1 },
                date: new Date(now.getTime() - 86400000 * 30 * 1) // 1 month ago
            },
            {
                userId: user._id,
                turn: 4,
                metrics: { profit: 250, cash: 6000, marketShare: 15, employees: 10, innovations: 2 },
                date: now
            }
        ];

        await PerformanceHistory.insertMany(performanceData);
        console.log("Performance history seeded successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding performance history:", error);
        process.exit(1);
    }
};

seedPerformance();
