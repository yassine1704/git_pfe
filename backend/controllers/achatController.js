import Decision from '../models/Decision.js';
import PlayerDecision from '../models/PlayerDecision.js';

// ============================================
// Controller للـ Achat (الشراء)
// ============================================

// 1. إنشاء طلبية جديدة
export const createOrder = async (req, res) => {
    try {
        const { orderId, fournisseur, articles, total } = req.body;
        const userId = req.user.id;

        // Validation
        if (!orderId || !fournisseur || !total) {
            return res.status(400).json({
                error: 'Manque des informations obligatoires'
            });
        }

        // Create new decision (Achat)
        const newOrder = new Decision({
            department: 'Achat',
            category: 'Order',
            details: {
                orderId,
                fournisseur,
                articles,
                total
            },
            currentStep: 'ACHAT_PENDING'
        });

        await newOrder.save();

        // 🎉 Unified HUB: Increment budget and supplier count in central strategy
        await PlayerDecision.findOneAndUpdate(
            { userId },
            { 
                $inc: { 
                    "achat.budgetAchat": total,
                    "achat.nbFournisseurs": 1 
                } 
            },
            { upsert: true }
        );

        res.status(201).json({
            message: '✅ Commande créée avec succès!',
            order: {
                _id: newOrder._id,
                ...newOrder.details,
                department: newOrder.department,
                category: newOrder.category,
                status: newOrder.status,
                currentStep: newOrder.currentStep,
                workflow: newOrder.workflow,
                createdAt: newOrder.createdAt
            }
        });

    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({
            error: 'Erreur lors de la création de la commande',
            details: error.message
        });
    }
};

// 2. تأكيد الشراء (Confirmation Achat)
export const confirmAchat = async (req, res) => {
    try {
        const { id } = req.params;
        const { user, comments } = req.body;

        // Find decision
        const order = await Decision.findById(id);

        if (!order || order.department !== 'Achat') {
            return res.status(404).json({ error: 'Commande introuvable' });
        }

        // Check if already confirmed
        if (order.workflow.achatConfirmed.status) {
            return res.status(400).json({
                error: 'Cette commande est déjà confirmée'
            });
        }

        // Update workflow
        order.workflow.achatConfirmed = {
            status: true,
            date: new Date(),
            user: user || 'Admin',
            comments: comments || ''
        };

        // Move to next step
        order.currentStep = 'QUALITE_PENDING';

        await order.save();

        res.status(200).json({
            message: '✅ Achat confirmé! Passage à la Qualité.',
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
        console.error('Error confirming achat:', error);
        res.status(500).json({
            error: 'Erreur lors de la confirmation',
            details: error.message
        });
    }
};

// 3. الحصول على كل الطلبيات
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Decision.find({ department: 'Achat' }).sort({ createdAt: -1 });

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
        console.error('Error fetching orders:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération des commandes',
            details: error.message
        });
    }
};

// 4. الحصول على طلبية واحدة
export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Decision.findById(id);

        if (!order || order.department !== 'Achat') {
            return res.status(404).json({ error: 'Commande introuvable' });
        }

        res.status(200).json({
            order: {
                _id: order._id,
                ...order.details,
                department: order.department,
                category: order.category,
                status: order.status,
                currentStep: order.currentStep,
                workflow: order.workflow,
                createdAt: order.createdAt
            }
        });

    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération de la commande',
            details: error.message
        });
    }
};

// 5. الحصول على الطلبيات حسب الحالة
export const getOrdersByStatus = async (req, res) => {
    try {
        const { status } = req.params;

        const orders = await Decision.find({ 
            department: 'Achat',
            currentStep: status 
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
            status,
            count: normalizedOrders.length,
            orders: normalizedOrders
        });

    } catch (error) {
        console.error('Error fetching orders by status:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération',
            details: error.message
        });
    }
};
