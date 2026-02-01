const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const forceAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const email = 'harish30@gmail.com';
        const result = await User.updateOne({ email }, { $set: { role: 'admin' } });

        console.log('Update Result:', result);
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

forceAdmin();
