import api from './axios';

const fournisseurService = {
    // Récupérer tous les fournisseurs internationaux
    getAllFournisseurs: async () => {
        try {
            const response = await api.get('/fournisseurs/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération des fournisseurs' };
        }
    },
    
    // Récupérer tous les fournisseurs nationaux
    getAllFournisseursNationaux: async () => {
        try {
            const response = await api.get('/fournisseurs/national');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération des fournisseurs nationaux' };
        }
    },

    // Récupérer tous les fournisseurs locaux
    getAllFournisseursLocaux: async () => {
        try {
            const response = await api.get('/fournisseurs/local');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération des fournisseurs locaux' };
        }
    }
};

export default fournisseurService;
