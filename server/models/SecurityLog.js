const mongoose = require('mongoose');

const securityLogSchema = new mongoose.Schema({
    event: {
        type: String,
        required: true
    },
    user: String, // Can be email or ID
    ipAddress: String,
    status: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'low'
    },
    details: String,
    timestamp: {
        type: Date,
        default: Date.now
    },
    userAgent: String,
    location: String
}, {
    timestamps: true
});

// Index for efficient querying
securityLogSchema.index({ timestamp: -1 });
securityLogSchema.index({ status: 1 });

module.exports = mongoose.model('SecurityLog', securityLogSchema);
