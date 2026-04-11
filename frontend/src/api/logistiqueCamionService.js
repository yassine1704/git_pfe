import api from './axios';

const logistiqueCamionService = {
    // Récupérer tous les camions disponibles
    getAllCamions: async () => {
        try {
            const response = await api.get('/logistique-camion/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération des camions' };
        }
    }
};

export default logistiqueCamionService;
