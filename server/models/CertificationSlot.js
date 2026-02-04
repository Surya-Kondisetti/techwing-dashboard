const mongoose = require('mongoose');

const certificationSlotSchema = new mongoose.Schema({
    exam: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    booked: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['available', 'filling-fast', 'full'],
        default: 'available'
    },
    registeredStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, {
    timestamps: true
});

// Auto-update status based on bookings
certificationSlotSchema.pre('save', function () {
    const percentBooked = (this.booked / this.total) * 100;
    if (percentBooked >= 100) {
        this.status = 'full';
    } else if (percentBooked >= 70) {
        this.status = 'filling-fast';
    } else {
        this.status = 'available';
    }
});

module.exports = mongoose.model('CertificationSlot', certificationSlotSchema);
