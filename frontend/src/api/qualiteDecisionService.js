import api from './axios';

const qualiteDecisionService = {
    saveDecision: async (decisionData) => {
        try {
            const response = await api.post('/qualite-decision/save', decisionData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error saving global decision' };
        }
    },
    getDecisions: async () => {
        try {
            const response = await api.get('/qualite-decision/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error fetching decisions' };
        }
    }
};

export default qualiteDecisionService;
