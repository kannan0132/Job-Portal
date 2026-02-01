const mongoose = require('mongoose');

const siteSettingsSchema = mongoose.Schema(
    {
        maintenanceMode: {
            type: Boolean,
            default: false,
        },
        registrationEnabled: {
            type: Boolean,
            default: true,
        },
        jobPostingEnabled: {
            type: Boolean,
            default: true,
        },
        siteName: {
            type: String,
            default: 'JobPortal',
        },
        contactEmail: {
            type: String,
            default: 'admin@jobportal.com',
        },
        maxJobsPerRecruiter: {
            type: Number,
            default: 50,
        },
    },
    {
        timestamps: true,
    }
);

const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);

module.exports = SiteSettings;
