const Category = require('../models/Category');
const Skill = require('../models/Skill');
const SiteSettings = require('../models/SiteSettings');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// --- Category Management ---

// @desc    Get all categories
// @route   GET /api/content/categories
const getCategories = async (req, res) => {
    const categories = await Category.find({}).sort({ name: 1 });
    res.json(categories);
};

// @desc    Create category
// @route   POST /api/content/categories
const createCategory = async (req, res) => {
    const { name, icon } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-');

    const categoryExists = await Category.findOne({ slug });
    if (categoryExists) {
        return res.status(400).json({ message: 'Category already exists' });
    }

    const category = await Category.create({ name, slug, icon });
    res.status(201).json(category);
};

// @desc    Update category
// @route   PUT /api/content/categories/:id
const updateCategory = async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (category) {
        category.name = req.body.name || category.name;
        category.icon = req.body.icon || category.icon;
        category.isActive = req.body.isActive !== undefined ? req.body.isActive : category.isActive;
        if (req.body.name) {
            category.slug = req.body.name.toLowerCase().replace(/\s+/g, '-');
        }
        const updated = await category.save();
        res.json(updated);
    } else {
        res.status(404).json({ message: 'Category not found' });
    }
};

// @desc    Delete category
// @route   DELETE /api/content/categories/:id
const deleteCategory = async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (category) {
        await category.deleteOne();
        res.json({ message: 'Category removed' });
    } else {
        res.status(404).json({ message: 'Category not found' });
    }
};

// --- Skill Management ---

// @desc    Get all skills
// @route   GET /api/content/skills
const getSkills = async (req, res) => {
    const skills = await Skill.find({}).sort({ name: 1 });
    res.json(skills);
};

// @desc    Create skill
// @route   POST /api/content/skills
const createSkill = async (req, res) => {
    const { name, category } = req.body;

    const skillExists = await Skill.findOne({ name });
    if (skillExists) {
        return res.status(400).json({ message: 'Skill already exists' });
    }

    const skill = await Skill.create({ name, category });
    res.status(201).json(skill);
};

// @desc    Update skill
// @route   PUT /api/content/skills/:id
const updateSkill = async (req, res) => {
    const skill = await Skill.findById(req.params.id);
    if (skill) {
        skill.name = req.body.name || skill.name;
        skill.category = req.body.category || skill.category;
        skill.isActive = req.body.isActive !== undefined ? req.body.isActive : skill.isActive;
        const updated = await skill.save();
        res.json(updated);
    } else {
        res.status(404).json({ message: 'Skill not found' });
    }
};

// @desc    Delete skill
// @route   DELETE /api/content/skills/:id
const deleteSkill = async (req, res) => {
    const skill = await Skill.findById(req.params.id);
    if (skill) {
        await skill.deleteOne();
        res.json({ message: 'Skill removed' });
    } else {
        res.status(404).json({ message: 'Skill not found' });
    }
};

// --- Site Settings ---

// @desc    Get site settings
// @route   GET /api/settings
const getSettings = async (req, res) => {
    let settings = await SiteSettings.findOne({});
    if (!settings) {
        settings = await SiteSettings.create({});
    }
    res.json(settings);
};

// @desc    Update site settings
// @route   PUT /api/settings
const updateSettings = async (req, res) => {
    let settings = await SiteSettings.findOne({});
    if (!settings) {
        settings = await SiteSettings.create(req.body);
    } else {
        Object.keys(req.body).forEach(key => {
            settings[key] = req.body[key];
        });
        await settings.save();
    }
    res.json(settings);
};

// @desc    Update admin profile
// @route   PUT /api/settings/admin/profile
const updateAdminProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        const updated = await user.save();
        res.json({
            _id: updated._id,
            name: updated.name,
            email: updated.email,
            role: updated.role,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Change admin password
// @route   PUT /api/settings/admin/password
const changeAdminPassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);

    if (user && (await user.matchPassword(currentPassword))) {
        user.password = newPassword;
        await user.save();
        res.json({ message: 'Password updated successfully' });
    } else {
        res.status(401).json({ message: 'Current password is incorrect' });
    }
};

module.exports = {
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
};
