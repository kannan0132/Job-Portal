const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const fixAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const emails = ['admin@jobportal.com', 'sanjika@mail.com']; // Reset both to be sure

        for (const email of emails) {
            const user = await User.findOne({ email });
            if (user) {
                console.log(`Found user: ${email}`);
                // Force update password and role
                user.password = 'password123';
                user.role = 'admin';
                user.isVerified = true;

                // This will trigger the pre('save') hook, verifying it works
                await user.save();
                console.log(`Updated ${email}: Role -> Admin, Password -> password123`);
            } else {
                console.log(`User not found: ${email}`);
                if (email === 'admin@jobportal.com') {
                    // Create if missing
                    await User.create({
                        name: 'System Admin',
                        email: email,
                        password: 'password123',
                        role: 'admin',
                        isVerified: true
                    });
                    console.log(`Created new admin: ${email}`);
                }
            }
        }

        console.log('-----------------------------------');
        console.log('DONE. Please restart your backend server.');
        process.exit(0);
    } catch (error) {
        console.error('Error updating admin:', error);
        process.exit(1);
    }
};

fixAdmin();
