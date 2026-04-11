import Decision from '../models/Decision.js';

// ============================================
// Controller for Quality Control
// ============================================

// 1. Quality Validation (Validation Qualité)
export const validateQualite = async (req, res) => {
    try {
        const { id } = req.params;
        const { user, comments } = req.body;

        const order = await Decision.findById(id);

        if (!order || order.department !== 'Achat') {
            return res.status(404).json({ error: 'Order not found' });
        }

        // Check if purchase is confirmed first
        if (!order.workflow.achatConfirmed.status) {
            return res.status(400).json({
                error: 'Purchase must be confirmed before quality validation'
            });
        }

        // Check if already validated
        if (order.workflow.qualiteValidated.status) {
            return res.status(400).json({
                error: 'Quality is already validated'
            });
        }

        // Update workflow
        order.workflow.qualiteValidated = {
            status: true,
            date: new Date(),
            user: user || 'Quality Inspector',
            comments: comments || ''
        };

        // Move to next step
        order.currentStep = 'LOGISTIQUE_PENDING';

        await order.save();

        res.status(200).json({
            message: '✅ Quality validated! Moving to Logistics.',
            order: {
                _id: order._id,
                ...order.details,
                department: order.department,
                category: order.category,
                status: order.status,
                currentStep: order.currentStep,
                workflow: order.workflow,
                updatedAt: order.updatedAt
            }
        });

    } catch (error) {
        console.error('Error validating qualite:', error);
        res.status(500).json({
            error: 'Error during quality validation',
            details: error.message
        });
    }
};

// 2. Reject Quality
export const rejectQualite = async (req, res) => {
    try {
        const { id } = req.params;
        const { user, comments } = req.body;

        const order = await Decision.findById(id);

        if (!order || order.department !== 'Achat') {
            return res.status(404).json({ error: 'Order not found' });
        }

        // Update workflow
        order.workflow.qualiteValidated = {
            status: false,
            date: new Date(),
            user: user || 'Quality Inspector',
            comments: comments || 'Quality non-compliant'
        };

        // Mark as rejected
        order.currentStep = 'REJECTED';

        await order.save();

        res.status(200).json({
            message: '❌ Quality rejected.',
            order: {
                _id: order._id,
                ...order.details,
                department: order.department,
                category: order.category,
                status: order.status,
                currentStep: order.currentStep,
                workflow: order.workflow,
                updatedAt: order.updatedAt
            }
        });

    } catch (error) {
        console.error('Error rejecting qualite:', error);
        res.status(500).json({
            error: 'Error during rejection',
            details: error.message
        });
    }
};

// 3. Get pending quality checks
export const getPendingQualite = async (req, res) => {
    try {
        const orders = await Decision.find({
            department: 'Achat',
            currentStep: 'QUALITE_PENDING'
        }).sort({ createdAt: -1 });

        const normalizedOrders = orders.map(o => ({
            _id: o._id,
            ...o.details,
            department: o.department,
            category: o.category,
            status: o.status,
            currentStep: o.currentStep,
            workflow: o.workflow,
            createdAt: o.createdAt
        }));

        res.status(200).json({
            count: normalizedOrders.length,
            orders: normalizedOrders
        });

    } catch (error) {
        console.error('Error fetching pending qualite:', error);
        res.status(500).json({
            error: 'Error fetching data',
            details: error.message
        });
    }
};
