import api from './axios';

const logistiqueLivraisonService = {
    addLivraison: async (livraisonData) => {
        try {
            const response = await api.post('/logistique-livraison/add', livraisonData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de l\'enregistrement' };
        }
    },

    getAllLivraisons: async () => {
        try {
            const response = await api.get('/logistique-livraison/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération' };
        }
    }
};

export default logistiqueLivraisonService;
