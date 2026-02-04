const mongoose = require('mongoose');

const mentorAttendanceSchema = new mongoose.Schema({
    mentor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    checkIn: Date,
    checkOut: Date,
    status: {
        type: String,
        enum: ['Present', 'Absent', 'Late', 'Half Day'],
        default: 'Present'
    },
    hoursWorked: Number,
    notes: String
}, {
    timestamps: true
});

// Compound index for efficient querying
mentorAttendanceSchema.index({ mentor: 1, date: -1 });

module.exports = mongoose.model('MentorAttendance', mentorAttendanceSchema);
