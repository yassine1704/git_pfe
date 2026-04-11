import Decision from '../models/Decision.js';

// ============================================
// Controller for Logistique
// ============================================

// 1. Confirm Reception
export const confirmReception = async (req, res) => {
    try {
        const { id } = req.params;
        const { user, comments } = req.body;

        // Find decision
        const order = await Decision.findById(id);

        if (!order || order.department !== 'Achat') {
            return res.status(404).json({ error: 'Commande introuvable' });
        }

        // Check if qualite is validated first
        if (!order.workflow.qualiteValidated.status) {
            return res.status(400).json({
                error: 'La qualité doit être validée avant la réception logistique'
            });
        }

        // Check if already received
        if (order.workflow.logistiqueReceived.status) {
            return res.status(400).json({
                error: 'La commande est déjà reçue'
            });
        }

        // Update workflow
        order.workflow.logistiqueReceived = {
            status: true,
            date: new Date(),
            user: user || 'Logistics Manager',
            comments: comments || ''
        };

        // Mark as completed
        order.currentStep = 'COMPLETED';

        await order.save();

        res.status(200).json({
            message: '✅ Réception confirmée! Commande complétée.',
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
        console.error('Error confirming reception:', error);
        res.status(500).json({
            error: 'Erreur lors de la confirmation de réception',
            details: error.message
        });
    }
};

// 2. Get pending logistique orders
export const getPendingLogistique = async (req, res) => {
    try {
        const orders = await Decision.find({
            department: 'Achat',
            currentStep: 'LOGISTIQUE_PENDING'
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
        console.error('Error fetching pending logistique:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération',
            details: error.message
        });
    }
};

// 3. Get completed orders
export const getCompletedOrders = async (req, res) => {
    try {
        const orders = await Decision.find({
            department: 'Achat',
            currentStep: 'COMPLETED'
        }).sort({ updatedAt: -1 });

        const normalizedOrders = orders.map(o => ({
            _id: o._id,
            ...o.details,
            department: o.department,
            category: o.category,
            status: o.status,
            currentStep: o.currentStep,
            workflow: o.workflow,
            updatedAt: o.updatedAt
        }));

        res.status(200).json({
            count: normalizedOrders.length,
            orders: normalizedOrders
        });

    } catch (error) {
        console.error('Error fetching completed orders:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération',
            details: error.message
        });
    }
};
