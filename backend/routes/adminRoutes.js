const express = require('express');
const {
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
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

// User Management
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/toggle-status', toggleUserStatus);

// Job Management
router.get('/jobs', getAllJobs);
router.put('/jobs/:id', updateJobStatus);
router.put('/jobs/:id/moderate', moderateJob);

// Company Management
router.get('/companies', getCompanies);
router.put('/companies/:id/verify', toggleCompanyVerification);
router.put('/companies/:id/block', toggleCompanyBlock);

// Application Monitoring
router.get('/applications', getAllApplications);
router.get('/applications/stats', getApplicationStats);

// Analytics & Export
router.get('/analytics', getAnalytics);
router.get('/export/jobs', exportJobsCSV);

module.exports = router;
