import api from './axios';

const logistiqueAchatService = {
    // Enregistrer un achat de camion
    addAchat: async (achatData) => {
        try {
            const response = await api.post('/logistique-achat/add', achatData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de l\'enregistrement' };
        }
    },

    // Récupérer tous les achats
    getAllAchats: async () => {
        try {
            const response = await api.get('/logistique-achat/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération' };
        }
    }
};

export default logistiqueAchatService;
