const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());




app.use(express.urlencoded({ extended: true }));

// Basic Route
app.get('/', (req, res) => {
    res.json({
        message: 'TechWing LMS API',
        version: '1.0.0',
        status: 'running'
    });
});

// Import Models
const User = require('./models/User');
const Course = require('./models/Course');
const Assignment = require('./models/Assignment');
const Placement = require('./models/Placement');
const MockInterview = require('./models/MockInterview');
const CertificationSlot = require('./models/CertificationSlot');
const DailyUpdate = require('./models/DailyUpdate');
const Task = require('./models/Task');
const MentorLeave = require('./models/MentorLeave');
const Session = require('./models/Session');
const Resource = require('./models/Resource');
const ProjectReview = require('./models/ProjectReview');
const StudentKit = require('./models/StudentKit');
const TraineeFeedback = require('./models/TraineeFeedback');
const InternalExam = require('./models/InternalExam');
const Announcement = require('./models/Announcement');
const AuditLog = require('./models/AuditLog');
const SupportTicket = require('./models/SupportTicket');
const SecurityLog = require('./models/SecurityLog');
const Notification = require('./models/Notification');
const Job = require('./models/Job');
const GeneratedQR = require('./models/GeneratedQR');
const Banner = require('./models/Banner');
const Banner = require('./models/Banner');
const MentorAttendance = require('./models/MentorAttendance');
const TraineeLeave = require('./models/TraineeLeave');

// JWT Helper
const jwt = require('jsonwebtoken');
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Middleware to protect routes
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: 'User not found' });
            }

            next();
        } catch (error) {
            console.error('Token verification failed:', error.message);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// Role-based authorization
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Role '${req.user.role}' is not authorized`
            });
        }
        next();
    };
};

// Helper to add id field
const addId = (doc) => doc ? { ...doc._doc, id: doc._id } : null;
const addIds = (docs) => docs.map(addId);

// ==================== AUTH ROUTES ====================
app.post('/api/auth/login', async (req, res) => {
    const { email, password, role } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            if (user.role !== role) {
                return res.status(401).json({ message: 'Invalid role for this user' });
            }

            res.json({
                id: user._id,
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
                phone: user.phone,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== USER ROUTES ====================
app.get('/api/users', protect, async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(addIds(users));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/users/profile', protect, async (req, res) => {
    res.json(addId(req.user));
});

app.post('/api/users', protect, authorize('admin'), async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(addId(user));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/users/:id', protect, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(addId(user));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== COURSE ROUTES ====================
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find({});
        res.json(addIds(courses));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/courses', protect, authorize('admin', 'mentor'), async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).json(addId(course));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/courses/:id', protect, authorize('admin', 'mentor'), async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(addId(course));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/courses/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.json({ message: 'Course deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== ASSIGNMENT ROUTES ====================
app.get('/api/assignments', protect, async (req, res) => {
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

app.post('/api/assignments', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.create({ ...req.body, assignedBy: req.user._id });
        res.status(201).json(addId(assignment));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/assignments/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!assignment) return res.status(404).json({ message: 'Not found' });
        res.json(addId(assignment));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/assignments/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== PLACEMENT ROUTES ====================
app.get('/api/placements', async (req, res) => {
    try {
        const placements = await Placement.find().populate('student', 'name email').sort({ placementDate: -1 });
        res.json(addIds(placements));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/placements', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const placement = await Placement.create(req.body);
        res.status(201).json(addId(placement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/placements/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const placement = await Placement.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!placement) return res.status(404).json({ message: 'Not found' });
        res.json(addId(placement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/placements/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Placement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== MOCK INTERVIEW ROUTES ====================
app.get('/api/mock-interviews', protect, async (req, res) => {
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

app.post('/api/mock-interviews', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const interview = await MockInterview.create(req.body);
        res.status(201).json(addId(interview));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== CERTIFICATION ROUTES ====================
app.get('/api/certifications', async (req, res) => {
    try {
        const slots = await CertificationSlot.find().sort({ date: 1 });
        res.json(addIds(slots));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/certifications', protect, authorize('admin'), async (req, res) => {
    try {
        const slot = await CertificationSlot.create(req.body);
        res.status(201).json(addId(slot));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== DAILY UPDATE ROUTES ====================
app.get('/api/daily-updates', protect, async (req, res) => {
    try {
        const updates = await DailyUpdate.find().populate('student', 'name email').sort({ date: -1 });
        res.json(addIds(updates));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/daily-updates', protect, async (req, res) => {
    try {
        const update = await DailyUpdate.create({ ...req.body, student: req.user._id });
        res.status(201).json(addId(update));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== TASK ROUTES ====================
app.get('/api/tasks', protect, async (req, res) => {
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

app.post('/api/tasks', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const task = await Task.create({ ...req.body, assignedBy: req.user._id });
        res.status(201).json(addId(task));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.patch('/api/tasks/:id/status', protect, async (req, res) => {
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

// ==================== MENTOR LEAVE ROUTES ====================
app.get('/api/mentor-leaves', protect, async (req, res) => {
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

app.post('/api/mentor-leaves', protect, authorize('mentor'), async (req, res) => {
    try {
        const leave = await MentorLeave.create({ ...req.body, mentor: req.user._id });
        res.status(201).json(addId(leave));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SESSION ROUTES ====================
app.get('/api/sessions', protect, async (req, res) => {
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

app.post('/api/sessions', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const session = await Session.create(req.body);
        res.status(201).json(addId(session));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/sessions/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Session.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== RESOURCE ROUTES ====================
app.get('/api/resources', protect, async (req, res) => {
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

app.post('/api/resources', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const resource = await Resource.create({ ...req.body, uploadedBy: req.user._id });
        res.status(201).json(addId(resource));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/resources/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Resource.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== PROJECT REVIEW ROUTES ====================
app.get('/api/project-reviews', protect, async (req, res) => {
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

app.post('/api/project-reviews', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const review = await ProjectReview.create(req.body);
        res.status(201).json(addId(review));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/project-reviews/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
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

// ==================== STUDENT KIT ROUTES ====================
app.get('/api/student-kits', protect, async (req, res) => {
    try {
        const kits = await StudentKit.find().populate('student', 'name email').sort({ issuedDate: -1 });
        res.json(addIds(kits));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/student-kits', protect, authorize('admin'), async (req, res) => {
    try {
        const kit = await StudentKit.create(req.body);
        res.status(201).json(addId(kit));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/student-kits/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await StudentKit.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== TRAINEE FEEDBACK ROUTES ====================
app.get('/api/trainee-feedback', protect, async (req, res) => {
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

app.post('/api/trainee-feedback', protect, async (req, res) => {
    try {
        const feedback = await TraineeFeedback.create({ ...req.body, student: req.user._id });
        res.status(201).json(addId(feedback));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== INTERNAL EXAM ROUTES ====================
app.get('/api/internal-exams', protect, async (req, res) => {
    try {
        const exams = await InternalExam.find().populate('course', 'title').sort({ date: -1 });
        res.json(addIds(exams));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/internal-exams', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const exam = await InternalExam.create(req.body);
        res.status(201).json(addId(exam));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/internal-exams/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const exam = await InternalExam.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!exam) return res.status(404).json({ message: 'Not found' });
        res.json(addId(exam));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== ANNOUNCEMENT ROUTES ====================
app.get('/api/announcements', protect, async (req, res) => {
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

app.post('/api/announcements', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const announcement = await Announcement.create({ ...req.body, createdBy: req.user._id });
        res.status(201).json(addId(announcement));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/announcements/:id', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== AUDIT LOG ROUTES ====================
app.get('/api/audit-logs', protect, authorize('admin'), async (req, res) => {
    try {
        const logs = await AuditLog.find().populate('user', 'name email').sort({ timestamp: -1 }).limit(100);
        res.json(addIds(logs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/audit-logs', protect, async (req, res) => {
    try {
        const log = await AuditLog.create({ ...req.body, user: req.user._id });
        res.status(201).json(addId(log));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SUPPORT TICKET ROUTES ====================
app.get('/api/support-tickets', protect, async (req, res) => {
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

app.post('/api/support-tickets', protect, async (req, res) => {
    try {
        const ticket = await SupportTicket.create({ ...req.body, user: req.user._id });
        res.status(201).json(addId(ticket));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.patch('/api/support-tickets/:id/status', protect, async (req, res) => {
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

app.delete('/api/support-tickets/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await SupportTicket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SECURITY LOG ROUTES ====================
app.get('/api/security-logs', protect, authorize('admin'), async (req, res) => {
    try {
        const logs = await SecurityLog.find().sort({ timestamp: -1 }).limit(100);
        res.json(addIds(logs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/security-logs', async (req, res) => {
    try {
        const log = await SecurityLog.create(req.body);
        res.status(201).json(addId(log));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== NOTIFICATION ROUTES ====================
app.get('/api/notifications', protect, async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(addIds(notifications));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/notifications', protect, async (req, res) => {
    try {
        const notification = await Notification.create(req.body);
        res.status(201).json(addId(notification));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.patch('/api/notifications/:id/read', protect, async (req, res) => {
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

// ==================== JOB ROUTES ====================
app.get('/api/jobs', async (req, res) => {
    try {
        const jobs = await Job.find({ status: { $ne: 'Closed' } }).sort({ postedDate: -1 });
        res.json(addIds(jobs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/jobs', protect, authorize('admin'), async (req, res) => {
    try {
        const job = await Job.create({ ...req.body, postedBy: req.user._id });
        res.status(201).json(addId(job));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/jobs/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!job) return res.status(404).json({ message: 'Not found' });
        res.json(addId(job));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== GENERATED QR ROUTES ====================
app.get('/api/generated-qrs', protect, async (req, res) => {
    try {
        const qrs = await GeneratedQR.find().populate('generatedBy', 'name').sort({ createdAt: -1 });
        res.json(addIds(qrs));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/generated-qrs', protect, async (req, res) => {
    try {
        const qr = await GeneratedQR.create({ ...req.body, generatedBy: req.user._id });
        res.status(201).json(addId(qr));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/generated-qrs/:id', protect, async (req, res) => {
    try {
        await GeneratedQR.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== BANNER ROUTES ====================
app.get('/api/banners', async (req, res) => {
    try {
        const banners = await Banner.find({ active: true }).sort({ order: 1 });
        res.json(addIds(banners));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/banners', protect, authorize('admin'), async (req, res) => {
    try {
        const banner = await Banner.create(req.body);
        res.status(201).json(addId(banner));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/banners/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!banner) return res.status(404).json({ message: 'Not found' });
        res.json(addId(banner));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== TRAINEE LEAVE ROUTES ====================
app.get('/api/trainee-leaves', protect, async (req, res) => {
    try {
        const leaves = await TraineeLeave.find()
            .populate('trainee', 'name email avatar batch')
            .sort({ createdAt: -1 });
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/trainee-leaves', protect, authorize('trainee'), async (req, res) => {
    try {
        const { startDate, endDate, reason } = req.body;
        const leave = await TraineeLeave.create({
            trainee: req.user._id,
            startDate,
            endDate,
            reason
        });
        const populatedLeave = await TraineeLeave.findById(leave._id).populate('trainee', 'name email avatar batch');
        res.status(201).json(populatedLeave);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.put('/api/trainee-leaves/:id', protect, authorize('admin', 'mentor'), async (req, res) => {
    try {
        const { status, rejectionReason } = req.body;
        const leave = await TraineeLeave.findById(req.params.id);

        if (!leave) {
            return res.status(404).json({ message: 'Leave request not found' });
        }

        leave.status = status || leave.status;
        if (status === 'Approved') {
            leave.approvedBy = req.user._id;
            leave.approvedAt = Date.now();
        }
        if (rejectionReason) {
            leave.rejectionReason = rejectionReason;
        }

        const updatedLeave = await leave.save();
        const populatedLeave = await TraineeLeave.findById(updatedLeave._id).populate('trainee', 'name email avatar batch');
        res.json(populatedLeave);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ==================== MENTOR ATTENDANCE ROUTES ====================
app.get('/api/mentor-attendance', protect, async (req, res) => {
    try {
        const attendance = await MentorAttendance.find()
            .populate('mentor', 'name email')
            .sort({ date: -1 });
        res.json(addIds(attendance));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/mentor-attendance', protect, authorize('mentor', 'admin'), async (req, res) => {
    try {
        const attendance = await MentorAttendance.create(req.body);
        res.status(201).json(addId(attendance));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ==================== SEED ROUTE ====================
app.post('/api/seed', async (req, res) => {
    try {
        // Clear all collections
        await User.deleteMany({});
        await Course.deleteMany({});
        await Assignment.deleteMany({});
        await Placement.deleteMany({});
        await MockInterview.deleteMany({});
        await CertificationSlot.deleteMany({});
        await Banner.deleteMany({});

        // Create Users
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@techwing.com',
            phone: '9999999999',
            password: 'admin',
            role: 'admin',
            avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=FF7600&color=fff'
        });

        const mentor = await User.create({
            name: 'Surya Mentor',
            email: 'mentor@techwing.com',
            phone: '8888888888',
            password: 'mentor',
            role: 'mentor',
            avatar: 'https://ui-avatars.com/api/?name=Surya+Mentor&background=FFD400&color=000'
        });

        const trainee = await User.create({
            name: 'Trainee One',
            email: 'trainee@techwing.com',
            phone: '7777777777',
            password: 'trainee',
            role: 'trainee',
            avatar: 'https://ui-avatars.com/api/?name=Trainee+One&background=random'
        });

        // Create Courses
        const course1 = await Course.create({
            title: 'Java Full Stack',
            students: 120,
            sessions: 45,
            duration: '4 Months',
            status: 'Active',
            instructor: 'Surya Mentor'
        });

        const course2 = await Course.create({
            title: 'AWS Cloud Architect',
            students: 85,
            sessions: 30,
            duration: '3 Months',
            status: 'Active',
            instructor: 'David Cloud'
        });

        // Create Sample Data
        await Assignment.create({
            title: 'Build REST API',
            description: 'Create a RESTful API using Spring Boot',
            deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            status: 'Pending',
            course: course1._id,
            assignedBy: mentor._id,
            assignedTo: [trainee._id]
        });

        await Placement.create({
            student: trainee._id,
            studentName: 'Alice Trainee',
            company: 'Google',
            package: '45 LPA',
            role: 'SDE-I',
            image: 'https://placehold.co/100x100/orange/white?text=G',
            verified: true
        });

        await MockInterview.create({
            trainee: trainee._id,
            mentor: mentor._id,
            type: 'Technical',
            score: 8.5,
            date: new Date(),
            feedback: 'Good performance, work on data structures'
        });

        await CertificationSlot.create({
            exam: 'Java Full Stack Certification',
            date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            time: '10:00 AM',
            total: 50,
            booked: 42,
            status: 'filling-fast'
        });

        await Banner.create([
            {
                title: 'New GenAI Course Launched!',
                subtitle: 'Enrollments open for Batch 12',
                color: 'from-purple-500 to-indigo-600',
                active: true,
                order: 1
            },
            {
                title: 'Placement Drive 2026',
                subtitle: 'Top MNCs hiring for Java Full Stack',
                color: 'from-brand-orange to-brand-yellow',
                active: true,
                order: 2
            }
        ]);

        res.json({
            success: true,
            message: 'Database seeded successfully',
            data: {
                users: 3,
                courses: 2,
                assignments: 1,
                placements: 1,
                mockInterviews: 1,
                certifications: 1,
                banners: 2
            }
        });
    } catch (error) {
        console.error('Seed error:', error);
        res.status(500).json({ message: error.message });
    }
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});
