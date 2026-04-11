import api from './axios';

const memberService = {
    getAll: (params = {}) => {
        const { page = 1, search, depts, roles, startDate, endDate } = params;
        let url = `/members?page=${page}`;
        if (search) url += `&search=${encodeURIComponent(search)}`;
        if (depts) url += `&depts=${encodeURIComponent(depts)}`;
        if (roles) url += `&roles=${encodeURIComponent(roles)}`;
        if (startDate) url += `&startDate=${startDate}`;
        if (endDate) url += `&endDate=${endDate}`;
        return api.get(url);
    },
    create: (data) => api.post('/members', data),
};

export default memberService;
