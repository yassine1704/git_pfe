import jwt from 'jsonwebtoken';
import User from '../models/Users.js';

// ============================================
// Middleware d'Authentification JWT
// ============================================

// Vérifier le token JWT
export const protect = async (req, res, next) => {
    try {
        let token;

        // 1. Vérifier si le token existe dans les headers
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        // 2. Si pas de token, erreur
        if (!token) {
            return res.status(401).json({
                error: 'Non autorisé - Token manquant'
            });
        }

        // 3. Vérifier et décoder le token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Récupérer l'utilisateur depuis la DB
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({
                error: 'Utilisateur introuvable'
            });
        }

        // 5. Ajouter l'utilisateur à la requête
        req.user = user;
        next();

    } catch (error) {
        console.error('Auth error:', error);

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Token invalide' });
        }

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Token expiré' });
        }

        res.status(500).json({
            error: 'Erreur d\'authentification',
            details: error.message
        });
    }
};

// ============================================
// Middleware de Vérification des Rôles
// ============================================
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                error: 'Non autorisé - Authentification requise'
            });
        }

        const userRole = req.user.role ? req.user.role.toLowerCase().trim() : '';
        const allowedRoles = roles.map(r => r.toLowerCase().trim());

        if (!allowedRoles.includes(userRole)) {
            console.log(`[AUTH] Access denied for user ${req.user.email}. Role: "${req.user.role}", Required one of: ${JSON.stringify(roles)}`);
            return res.status(403).json({
                error: `Accès refusé - Rôle actuel: "${req.user.role}". Requis: ${roles.join(' ou ')}`,
                debug: {
                    userRole: req.user.role,
                    allowedRoles: roles
                }
            });
        }

        next();
    };
};

// ============================================
// Générer un JWT Token
// ============================================
export const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
};
