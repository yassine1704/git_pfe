import api from './axios';

const recrutementService = {
    addBesoin: async (besoinData) => {
        try {
            const response = await api.post('/recrutement/add', besoinData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de l\'ajout' };
        }
    },
    getAllBesoins: async () => {
        try {
            const response = await api.get('/recrutement/all');
            return response.data.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération' };
        }
    }
};

export default recrutementService;
