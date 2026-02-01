const mongoose = require('mongoose');

const jobSchema = mongoose.Schema(
    {
        recruiter: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: true,
        },
        company: {
            type: String,
            required: true,
        },
        location: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        requirements: [String],
        salary: {
            type: Number,
        },
        jobType: {
            type: String,
            enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
            default: 'Full-time',
        },
        skillsRequired: [String],
        category: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ['Open', 'Closed'],
            default: 'Open',
        },
        experienceLevel: {
            type: String, // e.g., 'Entry Level', '3-5 Years'
        },
        educationLevel: {
            type: String, // e.g., 'Bachelor's Degree'
        },
        benefits: [String], // e.g., ['Health Insurance', 'Remote Work']
        moderationStatus: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'approved', // Set to approved by default for existing jobs
        },
        rejectionReason: String,
        moderatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        moderatedAt: Date,
    },
    {
        timestamps: true,
    }
);

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;
