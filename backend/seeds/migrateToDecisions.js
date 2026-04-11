import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Decision from '../models/Decision.js';
import RDDecision from '../models/RDDecision.js';
import RDRecruitment from '../models/RDRecruitment.js';
import Partnership from '../models/Partnership.js';
import connectDB from '../config/db.js';

dotenv.config();

const migrateData = async () => {
    try {
        await connectDB();
        console.log("Connected to MongoDB for migration...");

        // 1. Migrate RDDecisions
        const rdDecisions = await RDDecision.find({});
        console.log(`Found ${rdDecisions.length} RDDecisions to migrate.`);
        for (const rd of rdDecisions) {
            // Check if already in unified Decisions (by date/user/tab)
            const exists = await Decision.findOne({
                department: 'R&D',
                category: `RD_${rd.tab}`,
                'details.userId': rd.userId,
                createdAt: { $gte: new Date(rd.createdAt.getTime() - 1000), $lte: new Date(rd.createdAt.getTime() + 1000) }
            });

            if (!exists) {
                await Decision.create({
                    department: 'R&D',
                    category: `RD_${rd.tab}`,
                    details: {
                        userId: rd.userId,
                        quarter: rd.quarter,
                        tab: rd.tab,
                        investment: rd.investment,
                        selections: rd.selections,
                        partnershipType: rd.partnershipType
                    },
                    status: 'COMPLETED',
                    createdAt: rd.createdAt,
                    updatedAt: rd.updatedAt
                });
                console.log(`Migrated RDDecision for tab: ${rd.tab}`);
            }
        }

        // 2. Migrate RDRecruitment
        const recruitments = await RDRecruitment.find({});
        console.log(`Found ${recruitments.length} RDRecruitments to migrate.`);
        for (const r of recruitments) {
            const exists = await Decision.findOne({
                department: 'R&D',
                category: 'RD_Recrutement',
                'details.userId': r.userId,
                createdAt: { $gte: new Date(r.createdAt.getTime() - 1000), $lte: new Date(r.createdAt.getTime() + 1000) }
            });

            if (!exists) {
                await Decision.create({
                    department: 'R&D',
                    category: 'RD_Recrutement',
                    details: {
                        userId: r.userId,
                        quarter: r.quarter,
                        effectif: r.effectif,
                        qualification: r.qualification,
                        formation: r.formation
                    },
                    status: 'COMPLETED',
                    createdAt: r.createdAt,
                    updatedAt: r.updatedAt
                });
                console.log(`Migrated RDRecruitment for user: ${r.userId}`);
            }
        }

        // 3. Migrate Partnerships
        const partnerships = await Partnership.find({});
        console.log(`Found ${partnerships.length} Partnerships to migrate.`);
        for (const p of partnerships) {
             const exists = await Decision.findOne({
                department: 'R&D',
                category: 'RD_Partenariat',
                'details.userId': p.userId,
                'details.name': p.name
            });

            if (!exists) {
                await Decision.create({
                    department: 'R&D',
                    category: 'RD_Partenariat',
                    details: {
                        userId: p.userId,
                        name: p.name,
                        type: p.type,
                        isActive: p.isActive,
                        progress: p.progress,
                        stats: p.stats
                    },
                    status: 'COMPLETED',
                    createdAt: p.createdAt,
                    updatedAt: p.updatedAt
                });
                 console.log(`Migrated Partnership: ${p.name}`);
            }
        }

        console.log("Migration finished successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Migration failed:", error);
        process.exit(1);
    }
};

migrateData();
