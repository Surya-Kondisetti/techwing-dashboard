const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Assignment = require('../models/Assignment');

// @route   GET /api/assignments
// @desc    Get all assignments
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const assignments = await Assignment.find()
            .populate('course', 'title')
            .populate('assignedBy', 'name email')
            .sort({ deadline: -1 });
        res.json(assignments.map(a => ({ ...a._doc, id: a._id })));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/assignments
// @desc    Create assignment
// @access  Private (Mentor/Admin)
router.post('/', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.create({
            ...req.body,
            assignedBy: req.user._id
        });
        res.status(201).json({ ...assignment._doc, id: assignment._id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/assignments/:id
// @desc    Update assignment
// @access  Private (Mentor/Admin)
router.put('/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!assignment) {
            return res.status(404).json({ message: 'Assignment not found' });
        }
        res.json({ ...assignment._doc, id: assignment._id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/assignments/:id
// @desc    Delete assignment
// @access  Private (Admin)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndDelete(req.params.id);
        if (!assignment) {
            return res.status(404).json({ message: 'Assignment not found' });
        }
        res.json({ message: 'Assignment deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
