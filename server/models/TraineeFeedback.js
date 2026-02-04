const mongoose = require('mongoose');

const traineeFeedbackSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mentor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session'
    },
    category: {
        type: String,
        enum: ['Teaching', 'Content', 'Support', 'Overall']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('TraineeFeedback', traineeFeedbackSchema);
