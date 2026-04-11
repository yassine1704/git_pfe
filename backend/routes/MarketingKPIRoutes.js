import express from 'express';
import * as marketingKPIController from '../controllers/MarketingKPIController.js';

const router = express.Router();

// Calculate KPIs from request body
router.post('/calculate', marketingKPIController.calculateKPIs);

// Get KPIs for specific decision
router.get('/decision/:decisionId', marketingKPIController.getDecisionKPIs);

// Compare KPIs across decisions
router.post('/compare', marketingKPIController.compareKPIs);

// Get KPI benchmarks
router.get('/benchmarks', marketingKPIController.getKPIBenchmarks);

export default router;