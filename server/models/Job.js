const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    location: String,
    salary: String,
    status: {
        type: String,
        enum: ['Active', 'Hot', 'Closed'],
        default: 'Active'
    },
    category: String,
    description: String,
    requirements: [String],
    postedDate: {
        type: Date,
        default: Date.now
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    applicants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    expiresAt: Date
}, {
    timestamps: true
});

module.exports = mongoose.model('Job', jobSchema);
