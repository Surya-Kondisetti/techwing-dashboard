const mongoose = require('mongoose');

const courseSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    students: {
        type: Number,
        default: 0
    },
    sessions: {
        type: Number,
        default: 0
    },
    duration: {
        type: String,
        default: '6 Months'
    },
    fee: {
        type: Number,
        default: 15000
    },
    status: {
        type: String,
        enum: ['Active', 'Completed', 'Upcoming'],
        default: 'Active'
    },
    instructor: {
        type: String,
        default: 'Admin'
    }
}, {
    timestamps: true
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
