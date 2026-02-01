const express = require('express');
const {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getSkills,
    createSkill,
    updateSkill,
    deleteSkill,
    getSettings,
    updateSettings,
    updateAdminProfile,
    changeAdminPassword,
} = require('../controllers/contentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/categories', getCategories);
router.get('/skills', getSkills);

// Admin-only routes
router.use(protect);
router.use(authorize('admin'));

// Category Management
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Skill Management
router.post('/skills', createSkill);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

// Settings
router.get('/settings', getSettings);
router.put('/settings', updateSettings);
router.put('/settings/admin/profile', updateAdminProfile);
router.put('/settings/admin/password', changeAdminPassword);

module.exports = router;
