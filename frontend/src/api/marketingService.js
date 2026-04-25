import api from './axios';

const marketingService = {
    // Get all marketing decisions
    getDecisions: async () => {
        const response = await api.get('/marketing-decisions');
        return response.data;
    },

    // Get decisions for a specific user and round
    getDecisionByUserAndRound: async (userId, roundId) => {
        const response = await api.get(`/marketing-decisions/user/${userId}/round/${roundId}`);
        return response.data;
    },

    // Get stats for a game
    getStats: async (gameId) => {
        const response = await api.get(`/marketing-decisions/stats/${gameId}`);
        return response.data;
    },
};

export default marketingService;
