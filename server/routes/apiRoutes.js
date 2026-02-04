const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// Import all models
const Assignment = require('../models/Assignment');
const Placement = require('../models/Placement');
const MockInterview = require('../models/MockInterview');
const CertificationSlot = require('../models/CertificationSlot');
const DailyUpdate = require('../models/DailyUpdate');
const Task = require('../models/Task');
const MentorLeave = require('../models/MentorLeave');
const Session = require('../models/Session');
const Resource = require('../models/Resource');
const ProjectReview = require('../models/ProjectReview');
const StudentKit = require('../models/StudentKit');
const TraineeFeedback = require('../models/TraineeFeedback');
const InternalExam = require('../models/InternalExam');
const Announcement = require('../models/Announcement');
const AuditLog = require('../models/AuditLog');
const SupportTicket = require('../models/SupportTicket');
const SecurityLog = require('../models/SecurityLog');
const Notification = require('../models/Notification');
const Job = require('../models/Job');
const GeneratedQR = require('../models/GeneratedQR');
const Banner = require('../models/Banner');
const MentorAttendance = require('../models/MentorAttendance');

// Helper to add id field for frontend compatibility
const addId = (doc) => ({ ...doc._doc, id: doc._id });
const addIds = (docs) => docs.map(addId);

// ==================== ASSIGNMENTS ====================
router.get('/assignments', protect, async (req, res) => {
    try {
        const assignments = await Assignment.find()
            .populate('course', 'title')
            .populate('assignedBy', 'name email')
            .sort({ deadline: -1 });
        res.json(addIds(assignments));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/assignments', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.create({ ...req.body, assignedBy: req.user._id });
        res.status(201).json(addId(assignment));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/assignments/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!assignment) return res.status(404).json({ message: 'Not found' });
        res.json(addId(assignment));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/assignments/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== PLACEMENTS ====================
router.get('/placements', async (req, res) => {
    try {
        const placements = await Placement.find().populate('student', 'name email').sort({ placementDate: -1 });
        res.json(addIds(placements));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/placements', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const placement = await Placement.create(req.body);
        res.status(201).json(addId(placement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/placements/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const placement = await Placement.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!placement) return res.status(404).json({ message: 'Not found' });
        res.json(addId(placement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/placements/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Placement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== MOCK INTERVIEWS ====================
router.get('/mock-interviews', protect, async (req, res) => {
    try {
        const interviews = await MockInterview.find()
            .populate('trainee', 'name email')
            .populate('mentor', 'name')
            .sort({ date: -1 });
        res.json(addIds(interviews));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/mock-interviews', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const interview = await MockInterview.create(req.body);
        res.status(201).json(addId(interview));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== CERTIFICATIONS ====================
router.get('/certifications', async (req, res) => {
    try {
        const slots = await CertificationSlot.find().sort({ date: 1 });
        res.json(addIds(slots));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/certifications', protect, authorize('admin'), async (req, res) => {
    try {
        const slot = await CertificationSlot.create(req.body);
        res.status(201).json(addId(slot));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/certifications/:id/register', protect, async (req, res) => {
    try {
        const slot = await CertificationSlot.findById(req.params.id);
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        if (slot.booked >= slot.total) return res.status(400).json({ message: 'Slot full' });

        slot.registeredStudents.push(req.user._id);
        slot.booked += 1;
        await slot.save();
        res.json(addId(slot));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== DAILY UPDATES ====================
router.get('/daily-updates', protect, async (req, res) => {
    try {
        const updates = await DailyUpdate.find().populate('student', 'name email').sort({ date: -1 });
        res.json(addIds(updates));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/daily-updates', protect, async (req, res) => {
    try {
        const update = await DailyUpdate.create({ ...req.body, student: req.user._id });
        res.status(201).json(addId(update));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== TASKS ====================
router.get('/tasks', protect, async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate('assignedTo', 'name email')
            .populate('assignedBy', 'name')
            .sort({ dueDate: 1 });
        res.json(addIds(tasks));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/tasks', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const task = await Task.create({ ...req.body, assignedBy: req.user._id });
        res.status(201).json(addId(task));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/tasks/:id/status', protect, async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status, completedAt: req.body.status === 'Completed' ? new Date() : null },
            { new: true }
        );
        if (!task) return res.status(404).json({ message: 'Not found' });
        res.json(addId(task));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== MENTOR LEAVES ====================
router.get('/mentor-leaves', protect, async (req, res) => {
    try {
        const leaves = await MentorLeave.find()
            .populate('mentor', 'name email')
            .populate('approvedBy', 'name')
            .sort({ createdAt: -1 });
        res.json(addIds(leaves));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/mentor-leaves', protect, authorize('mentor'), async (req, res) => {
    try {
        const leave = await MentorLeave.create({ ...req.body, mentor: req.user._id });
        res.status(201).json(addId(leave));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/mentor-leaves/:id/approve', protect, authorize('admin'), async (req, res) => {
    try {
        const leave = await MentorLeave.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status, approvedBy: req.user._id, approvedAt: new Date() },
            { new: true }
        );
        if (!leave) return res.status(404).json({ message: 'Not found' });
        res.json(addId(leave));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SESSIONS ====================
router.get('/sessions', protect, async (req, res) => {
    try {
        const sessions = await Session.find()
            .populate('mentor', 'name email')
            .populate('course', 'title')
            .sort({ date: -1 });
        res.json(addIds(sessions));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/sessions', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const session = await Session.create(req.body);
        res.status(201).json(addId(session));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/sessions/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Session.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== RESOURCES ====================
router.get('/resources', protect, async (req, res) => {
    try {
        const resources = await Resource.find()
            .populate('uploadedBy', 'name')
            .populate('course', 'title')
            .sort({ createdAt: -1 });
        res.json(addIds(resources));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/resources', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const resource = await Resource.create({ ...req.body, uploadedBy: req.user._id });
        res.status(201).json(addId(resource));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/resources/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Resource.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== PROJECT REVIEWS ====================
router.get('/project-reviews', protect, async (req, res) => {
    try {
        const reviews = await ProjectReview.find()
            .populate('student', 'name email')
            .populate('reviewer', 'name')
            .sort({ date: -1 });
        res.json(addIds(reviews));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/project-reviews', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const review = await ProjectReview.create(req.body);
        res.status(201).json(addId(review));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/project-reviews/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const review = await ProjectReview.findByIdAndUpdate(
            req.params.id,
            { ...req.body, reviewedAt: new Date() },
            { new: true }
        );
        if (!review) return res.status(404).json({ message: 'Not found' });
        res.json(addId(review));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== STUDENT KITS ====================
router.get('/student-kits', protect, async (req, res) => {
    try {
        const kits = await StudentKit.find().populate('student', 'name email').sort({ issuedDate: -1 });
        res.json(addIds(kits));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/student-kits', protect, authorize('admin'), async (req, res) => {
    try {
        const kit = await StudentKit.create(req.body);
        res.status(201).json(addId(kit));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/student-kits/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await StudentKit.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== TRAINEE FEEDBACK ====================
router.get('/trainee-feedback', protect, async (req, res) => {
    try {
        const feedback = await TraineeFeedback.find()
            .populate('student', 'name email')
            .populate('mentor', 'name')
            .sort({ date: -1 });
        res.json(addIds(feedback));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/trainee-feedback', protect, async (req, res) => {
    try {
        const feedback = await TraineeFeedback.create({ ...req.body, student: req.user._id });
        res.status(201).json(addId(feedback));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== INTERNAL EXAMS ====================
router.get('/internal-exams', protect, async (req, res) => {
    try {
        const exams = await InternalExam.find().populate('course', 'title').sort({ date: -1 });
        res.json(addIds(exams));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/internal-exams', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const exam = await InternalExam.create(req.body);
        res.status(201).json(addId(exam));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/internal-exams/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const exam = await InternalExam.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!exam) return res.status(404).json({ message: 'Not found' });
        res.json(addId(exam));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== ANNOUNCEMENTS ====================
router.get('/announcements', protect, async (req, res) => {
    try {
        const announcements = await Announcement.find({ active: true })
            .populate('createdBy', 'name')
            .populate('course', 'title')
            .sort({ createdAt: -1 });
        res.json(addIds(announcements));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/announcements', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const announcement = await Announcement.create({ ...req.body, createdBy: req.user._id });
        res.status(201).json(addId(announcement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/announcements/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== AUDIT LOGS ====================
router.get('/audit-logs', protect, authorize('admin'), async (req, res) => {
    try {
        const logs = await AuditLog.find().populate('user', 'name email').sort({ timestamp: -1 }).limit(100);
        res.json(addIds(logs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/audit-logs', protect, async (req, res) => {
    try {
        const log = await AuditLog.create({ ...req.body, user: req.user._id });
        res.status(201).json(addId(log));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SUPPORT TICKETS ====================
router.get('/support-tickets', protect, async (req, res) => {
    try {
        const tickets = await SupportTicket.find()
            .populate('user', 'name email')
            .populate('assignedTo', 'name')
            .sort({ createdAt: -1 });
        res.json(addIds(tickets));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/support-tickets', protect, async (req, res) => {
    try {
        const ticket = await SupportTicket.create({ ...req.body, user: req.user._id });
        res.status(201).json(addId(ticket));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/support-tickets/:id/status', protect, async (req, res) => {
    try {
        const ticket = await SupportTicket.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status, resolvedAt: req.body.status === 'Resolved' ? new Date() : null },
            { new: true }
        );
        if (!ticket) return res.status(404).json({ message: 'Not found' });
        res.json(addId(ticket));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/support-tickets/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await SupportTicket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SECURITY LOGS ====================
router.get('/security-logs', protect, authorize('admin'), async (req, res) => {
    try {
        const logs = await SecurityLog.find().sort({ timestamp: -1 }).limit(100);
        res.json(addIds(logs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/security-logs', async (req, res) => {
    try {
        const log = await SecurityLog.create(req.body);
        res.status(201).json(addId(log));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== NOTIFICATIONS ====================
router.get('/notifications', protect, async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(addIds(notifications));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/notifications', protect, async (req, res) => {
    try {
        const notification = await Notification.create(req.body);
        res.status(201).json(addId(notification));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/notifications/:id/read', protect, async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            { read: true, readAt: new Date() },
            { new: true }
        );
        if (!notification) return res.status(404).json({ message: 'Not found' });
        res.json(addId(notification));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== JOBS ====================
router.get('/jobs', async (req, res) => {
    try {
        const jobs = await Job.find({ status: { $ne: 'Closed' } }).sort({ postedDate: -1 });
        res.json(addIds(jobs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/jobs', protect, authorize('admin'), async (req, res) => {
    try {
        const job = await Job.create({ ...req.body, postedBy: req.user._id });
        res.status(201).json(addId(job));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/jobs/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!job) return res.status(404).json({ message: 'Not found' });
        res.json(addId(job));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== GENERATED QRS ====================
router.get('/generated-qrs', protect, async (req, res) => {
    try {
        const qrs = await GeneratedQR.find().populate('generatedBy', 'name').sort({ createdAt: -1 });
        res.json(addIds(qrs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/generated-qrs', protect, async (req, res) => {
    try {
        const qr = await GeneratedQR.create({ ...req.body, generatedBy: req.user._id });
        res.status(201).json(addId(qr));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/generated-qrs/:id', protect, async (req, res) => {
    try {
        await GeneratedQR.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== BANNERS ====================
router.get('/banners', async (req, res) => {
    try {
        const banners = await Banner.find({ active: true }).sort({ order: 1 });
        res.json(addIds(banners));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/banners', protect, authorize('admin'), async (req, res) => {
    try {
        const banner = await Banner.create(req.body);
        res.status(201).json(addId(banner));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/banners/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!banner) return res.status(404).json({ message: 'Not found' });
        res.json(addId(banner));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== MENTOR ATTENDANCE ====================
router.get('/mentor-attendance', protect, async (req, res) => {
    try {
        const attendance = await MentorAttendance.find()
            .populate('mentor', 'name email')
            .sort({ date: -1 });
        res.json(addIds(attendance));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/mentor-attendance', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const attendance = await MentorAttendance.create(req.body);
        res.status(201).json(addId(attendance));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
