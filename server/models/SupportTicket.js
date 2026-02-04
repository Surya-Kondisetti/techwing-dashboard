const mongoose = require('mongoose');

const supportTicketSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
        default: 'Open'
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Urgent'],
        default: 'Medium'
    },
    category: String,
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    responses: [{
        message: String,
        by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        at: {
            type: Date,
            default: Date.now
        }
    }],
    resolvedAt: Date
}, {
    timestamps: true
});

module.exports = mongoose.model('SupportTicket', supportTicketSchema);
