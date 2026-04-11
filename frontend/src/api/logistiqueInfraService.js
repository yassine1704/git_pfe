import api from './axios';

const logistiqueInfraService = {
    // Ajouter une décision d'infrastructure
    addDecision: async (decisionData) => {
        try {
            const response = await api.post('/logistique-infra/add', decisionData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de l\'enregistrement' };
        }
    },

    // Récupérer toutes les décisions d'infrastructure
    getAllDecisions: async () => {
        try {
            const response = await api.get('/logistique-infra/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération' };
        }
    },

    // Récupérer le catalogue des infrastructures disponibles (MongoDB)
    getCatalogueInfrastructures: async () => {
        try {
            const response = await api.get('/logistique-infra/catalogue');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Erreur lors de la récupération du catalogue infrastructure' };
        }
    }
};

export default logistiqueInfraService;
