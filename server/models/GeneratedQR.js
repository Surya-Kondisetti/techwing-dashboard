const mongoose = require('mongoose');

const generatedQRSchema = new mongoose.Schema({
    purpose: {
        type: String,
        required: true
    },
    data: {
        type: String,
        required: true
    },
    qrCodeUrl: String,
    generatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    expiresAt: Date,
    scans: {
        type: Number,
        default: 0
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('GeneratedQR', generatedQRSchema);
