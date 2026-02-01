const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const { Parser } = require('json2csv');

// --- User Management ---

// @desc    Get all users
// @route   GET /api/admin/users
const getUsers = async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
};

// @desc    Deactivate/Delete user
// @route   DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot delete admin' });
        }
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Toggle user active status
// @route   PUT /api/admin/users/:id/toggle-status
const toggleUserStatus = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot modify admin status' });
        }
        user.isActive = !user.isActive;
        if (!user.isActive) {
            user.blockedAt = new Date();
            user.blockedReason = req.body.reason || 'Deactivated by admin';
        } else {
            user.blockedAt = null;
            user.blockedReason = null;
        }
        await user.save();
        res.json({ message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// --- Job Management ---

// @desc    Get all jobs
// @route   GET /api/admin/jobs
const getAllJobs = async (req, res) => {
    const jobs = await Job.find({}).populate('recruiter', 'name email');
    res.json(jobs);
};

// @desc    Update job status (Approve/Reject/Remove)
// @route   PUT /api/admin/jobs/:id
const updateJobStatus = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (job) {
        job.status = req.body.status || job.status;
        const updatedJob = await job.save();
        res.json(updatedJob);
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// @desc    Moderate job (approve/reject with reason)
// @route   PUT /api/admin/jobs/:id/moderate
const moderateJob = async (req, res) => {
    const { status, reason } = req.body;
    const job = await Job.findById(req.params.id);
    if (job) {
        job.moderationStatus = status;
        if (status === 'rejected') {
            job.rejectionReason = reason;
        }
        job.moderatedBy = req.user._id;
        job.moderatedAt = new Date();
        await job.save();
        res.json({ message: `Job ${status}`, job });
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// --- Company Management (Phase 4) ---

// @desc    Get all companies (recruiters)
// @route   GET /api/admin/companies
const getCompanies = async (req, res) => {
    const companies = await User.find({ role: 'recruiter' }).select('-password');
    const companiesWithStats = await Promise.all(companies.map(async (company) => {
        const jobCount = await Job.countDocuments({ recruiter: company._id });
        return {
            ...company.toObject(),
            jobCount
        };
    }));
    res.json(companiesWithStats);
};

// @desc    Toggle company verification
// @route   PUT /api/admin/companies/:id/verify
const toggleCompanyVerification = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user && user.role === 'recruiter') {
        if (!user.company) user.company = {};
        user.company.verified = !user.company.verified;
        user.company.verifiedAt = user.company.verified ? new Date() : null;
        await user.save();
        res.json({ message: `Company ${user.company.verified ? 'verified' : 'unverified'}`, user });
    } else {
        res.status(404).json({ message: 'Recruiter not found' });
    }
};

// @desc    Block/unblock company
// @route   PUT /api/admin/companies/:id/block
const toggleCompanyBlock = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user && user.role === 'recruiter') {
        if (!user.company) user.company = {};
        user.company.blocked = !user.company.blocked;
        await user.save();
        res.json({ message: `Company ${user.company.blocked ? 'blocked' : 'unblocked'}`, user });
    } else {
        res.status(404).json({ message: 'Recruiter not found' });
    }
};

// --- Application Monitoring (Phase 5) ---

// @desc    Get all applications
// @route   GET /api/admin/applications
const getAllApplications = async (req, res) => {
    const applications = await Application.find({})
        .populate('jobseeker', 'name email')
        .populate('job', 'title company')
        .sort({ createdAt: -1 });
    res.json(applications);
};

// @desc    Get application statistics
// @route   GET /api/admin/applications/stats
const getApplicationStats = async (req, res) => {
    const total = await Application.countDocuments();
    const pending = await Application.countDocuments({ status: 'Pending' });
    const reviewed = await Application.countDocuments({ status: 'Reviewed' });
    const accepted = await Application.countDocuments({ status: 'Accepted' });
    const rejected = await Application.countDocuments({ status: 'Rejected' });

    res.json({ total, pending, reviewed, accepted, rejected });
};

// --- Analytics ---

// @desc    Get system analytics
// @route   GET /api/admin/analytics
const getAnalytics = async (req, res) => {
    try {
        const now = new Date();
        const startOfDay = new Date(now.setHours(0, 0, 0, 0));
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // --- 1. User Analytics ---
        const totalUsers = await User.countDocuments();
        const newUsersToday = await User.countDocuments({ createdAt: { $gte: startOfDay } });
        const newUsersMonth = await User.countDocuments({ createdAt: { $gte: startOfMonth } });
        const seekerCount = await User.countDocuments({ role: 'jobseeker' });
        const recruiterCount = await User.countDocuments({ role: 'recruiter' });
        // Assume active users are those verified and not blocked
        const activeUsers = await User.countDocuments({ isActive: true, blockedAt: null });

        // --- 2. Job Analytics ---
        const totalJobs = await Job.countDocuments();
        const activeJobs = await Job.countDocuments({ status: 'Open' }); // Assuming 'Open' implies active
        const closedJobs = await Job.countDocuments({ status: 'Closed' });
        const newJobsToday = await Job.countDocuments({ createdAt: { $gte: startOfDay } });
        const newJobsMonth = await Job.countDocuments({ createdAt: { $gte: startOfMonth } });

        // Top Job Categories
        const topCategories = await Job.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        // Most Demanded Skills (Unwind and Count)
        const topSkills = await Job.aggregate([
            { $unwind: "$skillsRequired" },
            { $group: { _id: "$skillsRequired", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        // --- 3. Application Analytics ---
        const totalApplications = await Application.countDocuments();
        const newAppsToday = await Application.countDocuments({ createdAt: { $gte: startOfDay } });
        const newAppsMonth = await Application.countDocuments({ createdAt: { $gte: startOfMonth } });

        const appStatusStats = await Application.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        const appStatusMap = appStatusStats.reduce((acc, curr) => ({ ...acc, [curr._id]: curr.count }), {});

        // --- 4. Company Analytics ---
        const totalCompanies = await User.countDocuments({ role: 'recruiter' }); // Using recruiters as proxy for companies if 'Company' model doesn't exist separately

        // Top Recruiters (Companies posting most jobs)
        const topRecruiters = await Job.aggregate([
            { $group: { _id: "$recruiter", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 },
            { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'recruiterDetails' } },
            { $unwind: "$recruiterDetails" },
            { $project: { name: "$recruiterDetails.name", email: "$recruiterDetails.email", jobCount: "$count" } }
        ]);

        // --- 5. Graph Data (Monthly Growth for last 6 months) ---
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
        sixMonthsAgo.setDate(1);

        const userGrowth = await User.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const jobGrowth = await Job.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Merge growth data
        const months = [];
        for (let i = 0; i < 6; i++) {
            const d = new Date();
            d.setMonth(d.getMonth() - (5 - i));
            months.push(d.toISOString().slice(0, 7)); // YYYY-MM
        }

        const monthlyActivity = months.map(month => {
            const u = userGrowth.find(x => x._id === month);
            const j = jobGrowth.find(x => x._id === month);
            return {
                month: month, // Keep YYYY-MM format or convert to "Jan", "Feb" etc. frontend side
                users: u ? u.count : 0,
                jobs: j ? j.count : 0
            };
        });

        res.json({
            // 1. System Health & Summary
            systemHealth: {
                totalUsers,
                totalJobs,
                totalApplications,
                totalCompanies,
                activeUsers // "Active Users Now" approximation
            },
            // 2. User Activity Module
            userActivity: {
                totalUsers,
                activeUsers, // Proxy for "Currently Logged-in"
                newToday: newUsersToday,
                newThisMonth: newUsersMonth,
                breakdown: { seekerCount, recruiterCount }
            },
            // 3. Job Application Tracking
            applicationTracking: {
                total: totalApplications,
                today: newAppsToday,
                month: newAppsMonth,
                status: {
                    pending: appStatusMap['Pending'] || 0,
                    shortlisted: appStatusMap['Reviewed'] || 0, // Mapping Reviewed to Shortlisted concept
                    rejected: appStatusMap['Rejected'] || 0,
                    hired: appStatusMap['Accepted'] || 0,
                    others: (appStatusMap['Interview'] || 0) // Or other statuses
                }
            },
            // 4. Job Posting Analytics
            jobAnalytics: {
                total: totalJobs,
                active: activeJobs,
                expired: closedJobs, // Using closed as expired/inactive
                newToday: newJobsToday,
                newMonth: newJobsMonth,
                mostApplied: "See individual job stats", // Complex query, skipping for summary for now
                topCategories,
                topSkills
            },
            // 5. Company Module
            companyActivity: {
                totalCompanies,
                activeRecruiters: totalCompanies, // Approximation if 'active' field isn't separate
                topRecruiters
            },
            // 6. Reports
            monthlyActivity
        });

    } catch (error) {
        console.error("Analytics Error:", error);
        res.status(500).json({ message: "Server error fetching analytics" });
    }
};

// --- Export Functionality ---

// @desc    Export all jobs to CSV
// @route   GET /api/admin/export/jobs
const exportJobsCSV = async (req, res) => {
    try {
        const jobs = await Job.find({}).lean();
        const fields = ['title', 'company', 'location', 'salary', 'jobType', 'category', 'status', 'createdAt'];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(jobs);

        res.header('Content-Type', 'text/csv');
        res.attachment('jobs_export.csv');
        return res.send(csv);
    } catch (err) {
        res.status(500).json({ message: 'Error exporting CSV' });
    }
};

module.exports = {
    getUsers,
    deleteUser,
    toggleUserStatus,
    getAllJobs,
    updateJobStatus,
    moderateJob,
    getCompanies,
    toggleCompanyVerification,
    toggleCompanyBlock,
    getAllApplications,
    getApplicationStats,
    getAnalytics,
    exportJobsCSV
};
