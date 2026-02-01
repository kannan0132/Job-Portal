const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const listAdmins = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admins = await User.find({ role: 'admin' }).select('email name');

        console.log('--- ADMIN ACCOUNTS ---');
        if (admins.length === 0) {
            console.log('No admin accounts found.');
        } else {
            admins.forEach(admin => {
                console.log(`Email: ${admin.email}, Name: ${admin.name}`);
            });
        }
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

listAdmins();
