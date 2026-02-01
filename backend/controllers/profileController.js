const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        if (req.body.password) {
            user.password = req.body.password;
        }

        // Role specific profile updates
        if (user.role === 'jobseeker') {
            user.profile = {
                ...user.profile,
                bio: req.body.bio !== undefined ? req.body.bio : user.profile.bio,
                skills: req.body.skills !== undefined ? req.body.skills : user.profile.skills,
                education: req.body.education !== undefined ? req.body.education : user.profile.education,
                experience: req.body.experience !== undefined ? req.body.experience : user.profile.experience,
                visibility: req.body.visibility !== undefined ? req.body.visibility : user.profile.visibility,
            };
        } else if (user.role === 'recruiter') {
            user.company = {
                ...user.company,
                name: req.body.companyName || user.company.name,
                description: req.body.companyDescription || user.company.description,
                website: req.body.companyWebsite || user.company.website,
                location: req.body.companyLocation || user.company.location,
            };
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            profile: updatedUser.profile,
            company: updatedUser.company,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Upload resume
// @route   POST /api/auth/resume
// @access  Private
const uploadResume = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user && user.role === 'jobseeker') {
        user.profile.resume = `/${req.file.path}`;
        await user.save();
        res.json({ message: 'Resume uploaded successfully', resume: user.profile.resume });
    } else {
        res.status(404).json({ message: 'User not found or not a jobseeker' });
    }
};

module.exports = { updateUserProfile, uploadResume };
