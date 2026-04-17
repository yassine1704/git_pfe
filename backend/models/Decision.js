import mongoose from 'mongoose';

// ============================================
// Unified Decision Schema
// ============================================
const DecisionSchema = new mongoose.Schema({
    department: {
        type: String,
        required: true,
        enum: ['Achat', 'Qualite', 'Logistique', 'RH', 'Production', 'Marketing', 'Comptabilite', 'R&D', 'Direction Commerciale', 'Bourse', 'Banque']
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    },
    category: {
        type: String,
        required: true
        // e.g., 'Decision', 'Certification', 'Infrastructure', 'Camion', 'Amelioration'
    },
    // Contains data specific to the category
    details: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    // Common workflow logic for multi-step decisions
    workflow: {
        achatConfirmed: {
            status: { type: Boolean, default: false },
            date: { type: Date, default: null },
            user: { type: String, default: null },
            comments: { type: String, default: null }
        },
        qualiteValidated: {
            status: { type: Boolean, default: false },
            date: { type: Date, default: null },
            user: { type: String, default: null },
            comments: { type: String, default: null }
        },
        logistiqueReceived: {
            status: { type: Boolean, default: false },
            date: { type: Date, default: null },
            user: { type: String, default: null },
            comments: { type: String, default: null }
        }
    },
    currentStep: {
        type: String,
        default: 'PENDING'
    },
    status: {
        type: String,
        enum: ['PENDING', 'APPROVED', 'REJECTED', 'CONFIRMED', 'COMPLETED'],
        default: 'PENDING'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { minimize: false });

DecisionSchema.pre('save', function () {
    this.updatedAt = Date.now();
});

DecisionSchema.methods.canProceedToNextStep = function () {
    switch (this.currentStep) {
        case 'ACHAT_PENDING':
            return this.workflow && this.workflow.achatConfirmed && this.workflow.achatConfirmed.status;
        case 'QUALITE_PENDING':
            return this.workflow && this.workflow.qualiteValidated && this.workflow.qualiteValidated.status;
        case 'LOGISTIQUE_PENDING':
            return this.workflow && this.workflow.logistiqueReceived && this.workflow.logistiqueReceived.status;
        default:
            return false;
    }
};

DecisionSchema.methods.getNextStep = function () {
    switch (this.currentStep) {
        case 'ACHAT_PENDING':
            return 'QUALITE_PENDING';
        case 'QUALITE_PENDING':
            return 'LOGISTIQUE_PENDING';
        case 'LOGISTIQUE_PENDING':
            return 'COMPLETED';
        default:
            return this.currentStep;
    }
};

export default mongoose.model('Decision', DecisionSchema);
