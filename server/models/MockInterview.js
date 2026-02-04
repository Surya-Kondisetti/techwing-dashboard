const mongoose = require('mongoose');

const mockInterviewSchema = new mongoose.Schema({
    trainee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    traineeId: String, // For backward compatibility
    mentor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    type: {
        type: String,
        enum: ['Technical', 'HR', 'Behavioral'],
        required: true
    },
    score: {
        type: Number,
        min: 0,
        max: 10
    },
    date: {
        type: Date,
        required: true
    },
    feedback: String,
    duration: Number, // in minutes
    topics: [String]
}, {
    timestamps: true
});

module.exports = mongoose.model('MockInterview', mockInterviewSchema);
