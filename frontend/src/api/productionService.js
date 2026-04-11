import api from './axios';

const productionService = {
    getStats: async () => {
        try {
            const response = await api.get('/production/stats');
            return response.data.stats;
        } catch (error) {
            console.error('Error fetching production stats:', error);
            throw error;
        }
    },
    getHistory: async () => {
        try {
            const response = await api.get('/production/history');
            return response.data.history;
        } catch (error) {
            console.error('Error fetching production history:', error);
            throw error;
        }
    }
};

export default productionService;
