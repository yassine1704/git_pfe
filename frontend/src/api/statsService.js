import api from './axios';

const statsService = {
    // Get main dashboard statistics (KPIs, advice, and chart data)
    getDashboardStats: async () => {
        try {
            const response = await api.get('/stats/dashboard');
            return response.data.data;
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            throw error;
        }
    },

    // Get financial graph data and listings
    getFinancialStats: async () => {
        try {
            const response = await api.get('/stats/financial');
            return response.data.data;
        } catch (error) {
            console.error('Error fetching financial stats:', error);
            throw error;
        }
    }
};

export default statsService;
