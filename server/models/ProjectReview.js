const mongoose = require('mongoose');

const projectReviewSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    project: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Reviewed', 'Approved', 'Needs Revision'],
        default: 'Pending'
    },
    reviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    date: {
        type: Date,
        default: Date.now
    },
    score: {
        type: Number,
        min: 0,
        max: 100
    },
    feedback: String,
    githubUrl: String,
    liveUrl: String,
    reviewedAt: Date
}, {
    timestamps: true
});

module.exports = mongoose.model('ProjectReview', projectReviewSchema);
