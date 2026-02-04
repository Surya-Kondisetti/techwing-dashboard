const mongoose = require('mongoose');

const dailyUpdateSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    topicsLearned: [String],
    hoursStudied: Number,
    challenges: String,
    achievements: String,
    mood: {
        type: String,
        enum: ['Excellent', 'Good', 'Okay', 'Struggling']
    },
    notes: String
}, {
    timestamps: true
});

module.exports = mongoose.model('DailyUpdate', dailyUpdateSchema);
