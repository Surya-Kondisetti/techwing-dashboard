import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    // State for all data entities
    const [users, setUsers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [stats, setStats] = useState(null);
    const [banners, setBanners] = useState([]);
    const [mockInterviews, setMockInterviews] = useState([]);
    const [placements, setPlacements] = useState([]);
    const [certificationSlots, setCertificationSlots] = useState([]);
    const [dailyUpdates, setDailyUpdates] = useState([]);
    const [generatedQRs, setGeneratedQRs] = useState([]);
    const [mentorLeaves, setMentorLeaves] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [mentorAttendance, setMentorAttendance] = useState([]);
    const [traineeLeaves, setTraineeLeaves] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [resources, setResources] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [projectReviews, setProjectReviews] = useState([]);
    const [studentKits, setStudentKits] = useState([]);
    const [traineeFeedback, setTraineeFeedback] = useState([]);
    const [internalExams, setInternalExams] = useState([]);
    const [auditLogs, setAuditLogs] = useState([]);
    const [supportTickets, setSupportTickets] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [securityLogs, setSecurityLogs] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const { user } = useAuth();
    const API_URL = 'http://localhost:5000/api';

    // Fetch all data from MongoDB on mount/auth change
    useEffect(() => {
        const fetchAllData = async () => {
            // Reset loading state on auth change
            setIsLoading(true);

            try {
                // Set auth token if user is logged in
                const isAuthenticated = !!user;

                // 1. Fetch Public Data (Available to all)
                const [
                    usersRes,
                    coursesRes,
                    bannersRes,
                    placementsRes,
                    jobsRes,
                    certificationsRes
                ] = await Promise.all([
                    axios.get(`${API_URL}/users`).catch(err => { console.error("Users fetch failed:", err.message); return { data: [] }; }),
                    axios.get(`${API_URL}/courses`).catch(err => { console.error("Courses fetch failed:", err.message); return { data: [] }; }),
                    axios.get(`${API_URL}/banners`).catch(err => { console.error("Banners fetch failed:", err.message); return { data: [] }; }),
                    axios.get(`${API_URL}/placements`).catch(err => { console.error("Placements fetch failed:", err.message); return { data: [] }; }),
                    axios.get(`${API_URL}/jobs`).catch(err => { console.error("Jobs fetch failed:", err.message); return { data: [] }; }),
                    axios.get(`${API_URL}/certifications`).catch(err => { console.error("Certifications fetch failed:", err.message); return { data: [] }; })
                ]);

                setUsers(usersRes.data || []);
                setCourses(coursesRes.data || []);
                setBanners(bannersRes.data || []);
                setPlacements(placementsRes.data || []);
                setJobs(jobsRes.data || []);
                setCertificationSlots(certificationsRes.data || []);

                // Variable to hold exams for stats calculation
                let fetchedExams = [];

                // 2. Fetch Protected Data (Only if authenticated)
                if (isAuthenticated) {
                    const [
                        assignmentsRes,
                        interviewsRes,
                        updatesRes,
                        tasksRes,
                        leavesRes,
                        sessionsRes,
                        resourcesRes,
                        reviewsRes,
                        kitsRes,
                        feedbackRes,
                        examsRes,
                        announcementsRes,
                        qrsRes,
                        attendanceRes,
                        notificationsRes,
                        ticketsRes,
                        traineeLeavesRes
                    ] = await Promise.all([
                        axios.get(`${API_URL}/assignments`).catch(err => { console.error("Assignments fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/mock-interviews`).catch(err => { console.error("Interviews fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/daily-updates`).catch(err => { console.error("Updates fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/tasks`).catch(err => { console.error("Tasks fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/mentor-leaves`).catch(err => { console.error("Leaves fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/sessions`).catch(err => { console.error("Sessions fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/resources`).catch(err => { console.error("Resources fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/project-reviews`).catch(err => { console.error("Reviews fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/student-kits`).catch(err => { console.error("Kits fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/trainee-feedback`).catch(err => { console.error("Feedback fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/internal-exams`).catch(err => { console.error("Exams fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/announcements`).catch(err => { console.error("Announcements fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/generated-qrs`).catch(err => { console.error("QRs fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/mentor-attendance`).catch(err => { console.error("Attendance fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/notifications`).catch(err => { console.error("Notifications fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/support-tickets`).catch(err => { console.error("Tickets fetch failed:", err.message); return { data: [] }; }),
                        axios.get(`${API_URL}/trainee-leaves`).catch(err => { console.error("Trainee Leaves fetch failed:", err.message); return { data: [] }; })
                    ]);

                    setAssignments(assignmentsRes.data || []);
                    setMockInterviews(interviewsRes.data || []);
                    setDailyUpdates(updatesRes.data || []);
                    setTasks(tasksRes.data || []);
                    setMentorLeaves(leavesRes.data || []);
                    setSessions(sessionsRes.data || []);
                    setResources(resourcesRes.data || []);
                    setProjectReviews(reviewsRes.data || []);
                    setStudentKits(kitsRes.data || []);
                    setTraineeFeedback(feedbackRes.data || []);
                    setInternalExams(examsRes.data || []);
                    fetchedExams = examsRes.data || []; // Capture for stats
                    setAnnouncements(announcementsRes.data || []);
                    setGeneratedQRs(qrsRes.data || []);
                    setMentorAttendance(attendanceRes.data || []);
                    setNotifications(notificationsRes.data || []);
                    setSupportTickets(ticketsRes.data || []);
                    setTraineeLeaves(traineeLeavesRes ? traineeLeavesRes.data : []); // Note: need to adjust destructuring above
                }

                // 3. Calculate Stats (Dynamic & Data-Driven)
                const finalUsers = usersRes.data || [];
                const finalCourses = coursesRes.data || [];
                const finalPlacements = placementsRes.data || [];

                // Calculate Monthly Revenue: Sum of (Course Students * Course Fee)
                // Using default fee of 15000 if not specified in DB
                const monthlyRevenue = finalCourses.reduce((sum, course) => {
                    return sum + ((course.students || 0) * (course.fee || 15000));
                }, 0);

                // Calculate Top Performers: Based on Internal Exam Results
                const studentScores = {};

                fetchedExams.forEach(exam => {
                    if (exam.results && Array.isArray(exam.results)) {
                        exam.results.forEach(result => {
                            if (result.student) {
                                // Handle populated vs unpopulated student ID
                                const sId = result.student._id || result.student;
                                const sName = result.student.name || 'Unknown Student';

                                if (!studentScores[sId]) {
                                    studentScores[sId] = { totalScore: 0, count: 0, name: sName, course: exam.course?.title || 'General' };
                                }
                                studentScores[sId].totalScore += (result.score || 0);
                                studentScores[sId].count += 1;
                            }
                        });
                    }
                });

                let topPerformers = Object.values(studentScores)
                    .map(s => ({
                        name: s.name,
                        course: s.course,
                        score: s.count > 0 ? Math.round(s.totalScore / s.count) : 0
                    }))
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 5);

                // Fallback for demo if no exam data exists yet
                if (topPerformers.length === 0 && finalUsers.length > 0) {
                    topPerformers = [{ name: 'System Active', course: 'Waiting for Data', score: 0 }];
                }

                setStats({
                    totalStudents: finalUsers.filter(u => u.role === 'trainee').length,
                    totalTrainees: finalUsers.filter(u => u.role === 'trainee').length, // Alias
                    activeCourses: finalCourses.filter(c => c.status === 'Active').length,
                    totalMentors: finalUsers.filter(u => u.role === 'mentor').length,
                    placedTrainees: finalPlacements.length,
                    completionRate: 87, // Static for now
                    monthlyRevenue: monthlyRevenue,
                    topPerformers: topPerformers
                });

            } catch (error) {
                console.error("Failed to fetch data from MongoDB", error);

                // Reset to safe defaults on error
                setUsers([]);
                setCourses([]);
                setBanners([]);
                setPlacements([]);
                setStats({
                    totalStudents: 0,
                    totalTrainees: 0,
                    activeCourses: 0,
                    totalMentors: 0,
                    completionRate: 0,
                    placedTrainees: 0,
                    monthlyRevenue: 0,
                    topPerformers: []
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchAllData();
    }, [user]);

    // ==================== USER ACTIONS ====================
    const addUser = async (userData) => {
        try {
            const res = await axios.post(`${API_URL}/users`, userData);
            setUsers(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add user", error);
            throw error;
        }
    };

    const updateUser = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/users/${id}`, updates);
            setUsers(prev => prev.map(u => u.id === id || u._id === id ? res.data : u));
            return res.data;
        } catch (error) {
            console.error("Failed to update user", error);
            throw error;
        }
    };

    // ==================== COURSE ACTIONS ====================
    const addCourse = async (courseData) => {
        try {
            const res = await axios.post(`${API_URL}/courses`, courseData);
            setCourses(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add course", error);
            throw error;
        }
    };

    const updateCourse = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/courses/${id}`, updates);
            setCourses(prev => prev.map(c => c.id === id || c._id === id ? res.data : c));
            return res.data;
        } catch (error) {
            console.error("Failed to update course", error);
            throw error;
        }
    };

    const deleteCourse = async (id) => {
        try {
            await axios.delete(`${API_URL}/courses/${id}`);
            setCourses(prev => prev.filter(c => c.id !== id && c._id !== id));
        } catch (error) {
            console.error("Failed to delete course", error);
            throw error;
        }
    };

    // ==================== ASSIGNMENT ACTIONS ====================
    const addAssignment = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/assignments`, data);
            setAssignments(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add assignment", error);
            throw error;
        }
    };

    const updateAssignmentStatus = async (id, status) => {
        try {
            const res = await axios.put(`${API_URL}/assignments/${id}`, { status });
            setAssignments(prev => prev.map(a => a.id === id || a._id === id ? res.data : a));
            return res.data;
        } catch (error) {
            console.error("Failed to update assignment", error);
            throw error;
        }
    };

    // ==================== PLACEMENT ACTIONS ====================
    const addPlacement = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/placements`, data);
            setPlacements(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add placement", error);
            throw error;
        }
    };

    const updatePlacement = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/placements/${id}`, updates);
            setPlacements(prev => prev.map(p => p.id === id || p._id === id ? res.data : p));
            return res.data;
        } catch (error) {
            console.error("Failed to update placement", error);
            throw error;
        }
    };

    const deletePlacement = async (id) => {
        try {
            await axios.delete(`${API_URL}/placements/${id}`);
            setPlacements(prev => prev.filter(p => p.id !== id && p._id !== id));
        } catch (error) {
            console.error("Failed to delete placement", error);
            throw error;
        }
    };

    // ==================== MOCK INTERVIEW ACTIONS ====================
    const addInterview = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/mock-interviews`, data);
            setMockInterviews(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add interview", error);
            throw error;
        }
    };

    // ==================== DAILY UPDATE ACTIONS ====================
    const addDailyUpdate = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/daily-updates`, data);
            setDailyUpdates(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add daily update", error);
            throw error;
        }
    };

    // ==================== TASK ACTIONS ====================
    const addTask = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/tasks`, data);
            setTasks(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add task", error);
            throw error;
        }
    };

    const updateTaskStatus = async (id, status) => {
        try {
            const res = await axios.patch(`${API_URL}/tasks/${id}/status`, { status });
            setTasks(prev => prev.map(t => t.id === id || t._id === id ? res.data : t));
            return res.data;
        } catch (error) {
            console.error("Failed to update task status", error);
            throw error;
        }
    };

    // ==================== TRAINEE LEAVE ACTIONS ====================
    const updateTraineeLeaveStatus = async (id, status, rejectionReason = null) => {
        try {
            const res = await axios.put(`${API_URL}/trainee-leaves/${id}`, { status, rejectionReason });
            setTraineeLeaves(prev => prev.map(l => l.id === id || l._id === id ? res.data : l));
            return res.data;
        } catch (error) {
            console.error("Failed to update leave status", error);
            throw error;
        }
    };

    // ==================== MENTOR LEAVE ACTIONS ====================
    const addMentorLeave = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/mentor-leaves`, data);
            setMentorLeaves(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add mentor leave", error);
            throw error;
        }
    };

    // ==================== SESSION ACTIONS ====================
    const addSession = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/sessions`, data);
            setSessions(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add session", error);
            throw error;
        }
    };

    const deleteSession = async (id) => {
        try {
            await axios.delete(`${API_URL}/sessions/${id}`);
            setSessions(prev => prev.filter(s => s.id !== id && s._id !== id));
        } catch (error) {
            console.error("Failed to delete session", error);
            throw error;
        }
    };

    // ==================== RESOURCE ACTIONS ====================
    const addResource = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/resources`, data);
            setResources(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add resource", error);
            throw error;
        }
    };

    const deleteResource = async (id) => {
        try {
            await axios.delete(`${API_URL}/resources/${id}`);
            setResources(prev => prev.filter(r => r.id !== id && r._id !== id));
        } catch (error) {
            console.error("Failed to delete resource", error);
            throw error;
        }
    };

    // ==================== PROJECT REVIEW ACTIONS ====================
    const addReview = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/project-reviews`, data);
            setProjectReviews(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add review", error);
            throw error;
        }
    };

    const updateReview = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/project-reviews/${id}`, updates);
            setProjectReviews(prev => prev.map(r => r.id === id || r._id === id ? res.data : r));
            return res.data;
        } catch (error) {
            console.error("Failed to update review", error);
            throw error;
        }
    };

    // ==================== STUDENT KIT ACTIONS ====================
    const addKitRecord = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/student-kits`, data);
            setStudentKits(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add kit record", error);
            throw error;
        }
    };

    const deleteKitRecord = async (id) => {
        try {
            await axios.delete(`${API_URL}/student-kits/${id}`);
            setStudentKits(prev => prev.filter(k => k.id !== id && k._id !== id));
        } catch (error) {
            console.error("Failed to delete kit record", error);
            throw error;
        }
    };

    // ==================== TRAINEE FEEDBACK ACTIONS ====================
    const addFeedback = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/trainee-feedback`, data);
            setTraineeFeedback(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add feedback", error);
            throw error;
        }
    };

    // ==================== INTERNAL EXAM ACTIONS ====================
    const addExam = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/internal-exams`, data);
            setInternalExams(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add exam", error);
            throw error;
        }
    };

    const updateExam = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/internal-exams/${id}`, updates);
            setInternalExams(prev => prev.map(e => e.id === id || e._id === id ? res.data : e));
            return res.data;
        } catch (error) {
            console.error("Failed to update exam", error);
            throw error;
        }
    };

    // ==================== ANNOUNCEMENT ACTIONS ====================
    const addAnnouncement = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/announcements`, data);
            setAnnouncements(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add announcement", error);
            throw error;
        }
    };

    const deleteAnnouncement = async (id) => {
        try {
            await axios.delete(`${API_URL}/announcements/${id}`);
            setAnnouncements(prev => prev.filter(a => a.id !== id && a._id !== id));
        } catch (error) {
            console.error("Failed to delete announcement", error);
            throw error;
        }
    };

    // ==================== QR CODE ACTIONS ====================
    const addGeneratedQR = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/generated-qrs`, data);
            setGeneratedQRs(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add QR", error);
            throw error;
        }
    };

    const deleteGeneratedQR = async (id) => {
        try {
            await axios.delete(`${API_URL}/generated-qrs/${id}`);
            setGeneratedQRs(prev => prev.filter(q => q.id !== id && q._id !== id));
        } catch (error) {
            console.error("Failed to delete QR", error);
            throw error;
        }
    };

    // ==================== BANNER ACTIONS ====================
    const addBanner = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/banners`, data);
            setBanners(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add banner", error);
            throw error;
        }
    };

    const updateBanner = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/banners/${id}`, updates);
            setBanners(prev => prev.map(b => b.id === id || b._id === id ? res.data : b));
            return res.data;
        } catch (error) {
            console.error("Failed to update banner", error);
            throw error;
        }
    };

    // ==================== MENTOR ATTENDANCE ACTIONS ====================
    const logMentorAttendance = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/mentor-attendance`, data);
            setMentorAttendance(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to log attendance", error);
            throw error;
        }
    };

    // ==================== SUPPORT TICKET ACTIONS ====================
    const addSupportTicket = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/support-tickets`, data);
            setSupportTickets(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add support ticket", error);
            throw error;
        }
    };

    const updateTicketStatus = async (id, status) => {
        try {
            const res = await axios.patch(`${API_URL}/support-tickets/${id}/status`, { status });
            setSupportTickets(prev => prev.map(t => t.id === id || t._id === id ? res.data : t));
            return res.data;
        } catch (error) {
            console.error("Failed to update ticket status", error);
            throw error;
        }
    };

    const deleteTicket = async (id) => {
        try {
            await axios.delete(`${API_URL}/support-tickets/${id}`);
            setSupportTickets(prev => prev.filter(t => t.id !== id && t._id !== id));
        } catch (error) {
            console.error("Failed to delete ticket", error);
            throw error;
        }
    };

    // ==================== NOTIFICATION ACTIONS ====================
    const addNotification = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/notifications`, data);
            setNotifications(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add notification", error);
            throw error;
        }
    };

    const markNotificationRead = async (id) => {
        try {
            const res = await axios.patch(`${API_URL}/notifications/${id}/read`);
            setNotifications(prev => prev.map(n => n.id === id || n._id === id ? res.data : n));
            return res.data;
        } catch (error) {
            console.error("Failed to mark notification as read", error);
            throw error;
        }
    };

    // ==================== JOB ACTIONS ====================
    const addJob = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/jobs`, data);
            setJobs(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add job", error);
            throw error;
        }
    };

    const updateJob = async (id, updates) => {
        try {
            const res = await axios.put(`${API_URL}/jobs/${id}`, updates);
            setJobs(prev => prev.map(j => j.id === id || j._id === id ? res.data : j));
            return res.data;
        } catch (error) {
            console.error("Failed to update job", error);
            throw error;
        }
    };

    // ==================== AUDIT LOG ACTIONS ====================
    const addAuditLog = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/audit-logs`, data);
            setAuditLogs(prev => [...prev, res.data]);
            return res.data;
        } catch (error) {
            console.error("Failed to add audit log", error);
            // Don't throw - audit logs are non-critical
        }
    };

    // ==================== CURRICULUM ACTIONS ====================
    const updateCurriculum = async (courseId, curriculum) => {
        try {
            const res = await axios.put(`${API_URL}/courses/${courseId}`, { curriculum });
            setCourses(prev => prev.map(c => c.id === courseId || c._id === courseId ? res.data : c));
            return res.data;
        } catch (error) {
            console.error("Failed to update curriculum", error);
            throw error;
        }
    };

    // ==================== MAINTENANCE MODE ====================
    const toggleMaintenanceMode = () => {
        setIsMaintenanceMode(prev => !prev);
    };

    const value = {
        // State
        users,
        courses,
        stats,
        banners,
        mockInterviews,
        placements,
        certificationSlots,
        dailyUpdates,
        generatedQRs,
        mentorLeaves,
        traineeLeaves,
        tasks,
        mentorAttendance,
        announcements,
        resources,
        sessions,
        projectReviews,
        studentKits,
        traineeFeedback,
        internalExams,
        auditLogs,
        supportTickets,
        notifications,
        securityLogs,
        jobs,
        assignments,
        isMaintenanceMode,
        isLoading,

        // Actions
        addUser,
        updateUser,
        addCourse,
        updateCourse,
        deleteCourse,
        addAssignment,
        updateAssignmentStatus,
        addPlacement,
        updatePlacement,
        deletePlacement,
        addInterview,
        addDailyUpdate,
        addTask,
        updateTaskStatus,
        addMentorLeave,
        updateTraineeLeaveStatus,
        addSession,
        deleteSession,
        addResource,
        deleteResource,
        addReview,
        updateReview,
        addKitRecord,
        deleteKitRecord,
        addFeedback,
        addExam,
        updateExam,
        addAnnouncement,
        deleteAnnouncement,
        addGeneratedQR,
        deleteGeneratedQR,
        addBanner,
        updateBanner,
        logMentorAttendance,
        addSupportTicket,
        updateTicketStatus,
        deleteTicket,
        addNotification,
        markNotificationRead,
        addJob,
        updateJob,
        addAuditLog,
        updateCurriculum,
        toggleMaintenanceMode
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
