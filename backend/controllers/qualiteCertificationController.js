import Decision from '../models/Decision.js';

// ============================================
// Controller for Quality Certifications
// ============================================

// 1. Add new certification (Investment or Renewal)
export const addCertification = async (req, res) => {
    try {
        const { category, type, investment, isRenewal } = req.body;

        if (!category || !type) {
            return res.status(400).json({
                error: 'Please specify certification type and category'
            });
        }

        const newCert = new Decision({
            department: 'Qualite',
            category: 'Certification',
            details: {
                category,
                type,
                investment,
                isRenewal
            }
        });

        await newCert.save();

        res.status(201).json({
            message: '✅ Quality decision saved successfully!',
            data: {
                _id: newCert._id,
                ...newCert.details,
                department: newCert.department,
                category: newCert.category,
                status: newCert.status,
                createdAt: newCert.createdAt
            }
        });

    } catch (error) {
        console.error('Error adding certification:', error);
        res.status(500).json({
            error: 'Error saving data',
            details: error.message
        });
    }
};

// 2. Get all certifications
export const getAllCertifications = async (req, res) => {
    try {
        const certs = await Decision.find({ 
            department: 'Qualite', 
            category: 'Certification' 
        }).sort({ createdAt: -1 });

        const normalizedCerts = certs.map(c => ({
            _id: c._id,
            ...c.details,
            department: c.department,
            category: c.category,
            status: c.status,
            createdAt: c.createdAt
        }));

        res.status(200).json({
            count: normalizedCerts.length,
            data: normalizedCerts
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error fetching data'
        });
    }
};
