const mongoose = require('mongoose');

const internalExamSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    },
    date: {
        type: Date,
        required: true
    },
    duration: Number, // in minutes
    status: {
        type: String,
        enum: ['Draft', 'Published', 'Ongoing', 'Completed'],
        default: 'Draft'
    },
    questions: {
        type: Number,
        default: 0
    },
    totalMarks: Number,
    passingMarks: Number,
    results: [{
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        score: Number,
        passed: Boolean,
        submittedAt: Date
    }],
    instructions: String
}, {
    timestamps: true
});

module.exports = mongoose.model('InternalExam', internalExamSchema);
