const mongoose = require('mongoose');

const studentKitSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    kitType: {
        type: String,
        required: true
    },
    issuedDate: {
        type: Date,
        default: Date.now
    },
    returnDate: Date,
    status: {
        type: String,
        enum: ['Issued', 'Returned', 'Lost', 'Damaged'],
        default: 'Issued'
    },
    items: [String],
    condition: String,
    notes: String
}, {
    timestamps: true
});

module.exports = mongoose.model('StudentKit', studentKitSchema);
