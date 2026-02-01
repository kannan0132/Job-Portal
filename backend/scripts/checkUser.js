const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const checkUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const email = 'harish30@gmail.com';
        const user = await User.findOne({ email });
        if (user) {
            console.log(`CHECK_RESULT: User ${user.email} Role is [${user.role}]`);
        } else {
            console.log('CHECK_RESULT: User not found');
        }
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkUser();
