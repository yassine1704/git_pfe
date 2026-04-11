import api from './axios';

const assuranceService = {
    addChoice: async (choiceData) => {
        try {
            const response = await api.post('/assurance/add', choiceData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de l\'enregistrement' };
        }
    },
    getAllChoices: async () => {
        try {
            const response = await api.get('/assurance/all');
            return response.data.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération' };
        }
    },
    getCatalogueAssurances: async () => {
        try {
            const response = await api.get('/assurance/catalogue/assurances');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur de chargement du catalogue assurances' };
        }
    },
    getCatalogueLogiciels: async () => {
        try {
            const response = await api.get('/assurance/catalogue/logiciels');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur de chargement du catalogue logiciels' };
        }
    }

};

export default assuranceService;
