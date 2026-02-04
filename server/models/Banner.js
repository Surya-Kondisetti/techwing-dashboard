const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subtitle: String,
    color: String, // Tailwind gradient classes
    active: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    },
    link: String,
    image: String,
    startDate: Date,
    endDate: Date
}, {
    timestamps: true
});

module.exports = mongoose.model('Banner', bannerSchema);
