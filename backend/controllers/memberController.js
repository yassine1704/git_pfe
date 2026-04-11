import Member from '../models/Member.js';

const LIMIT = 10;

// @desc    Get paginated members
// @route   GET /api/members?page=1
export const getMembers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const skip = (page - 1) * LIMIT;
        const { search, depts, roles, startDate, endDate } = req.query;

        let query = {};

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        if (depts) {
            const deptList = depts.split(',');
            query.dept = { $in: deptList.map(d => d.trim()) };
        }

        if (roles) {
            const roleList = roles.split(',');
            query.role = { $in: roleList.map(r => r.trim()) };
        }

        if (startDate || endDate) {
            query.date = {};
            if (startDate) {
                const start = new Date(startDate);
                start.setUTCHours(0, 0, 0, 0);
                query.date.$gte = start;
            }
            if (endDate) {
                const end = new Date(endDate);
                end.setUTCHours(23, 59, 59, 999);
                query.date.$lte = end;
            }
        }

        const [members, total] = await Promise.all([
            Member.find(query).skip(skip).limit(LIMIT).lean(),
            Member.countDocuments(query)
        ]);

        const totalPages = Math.ceil(total / LIMIT);

        res.json({
            members,
            total,
            page,
            totalPages,
            limit: LIMIT
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a member
// @route   POST /api/members
export const createMember = async (req, res) => {
    try {
        const member = new Member(req.body);
        const savedMember = await member.save();
        res.status(201).json(savedMember);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
