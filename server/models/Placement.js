const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    studentName: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    package: String,
    role: String,
    placementDate: {
        type: Date,
        default: Date.now
    },
    image: String,
    verified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Placement', placementSchema);
