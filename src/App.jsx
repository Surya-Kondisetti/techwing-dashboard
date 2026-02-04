import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Splash from './pages/Splash';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import DashboardLayout from './components/layout/DashboardLayout';
import PageMotion from './components/ui/PageMotion';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import TraineeManagement from './pages/admin/TraineeManagement';
import MentorManagement from './pages/admin/MentorManagement';
import AttendanceLeave from './pages/admin/AttendanceLeave';
import Analytics from './pages/admin/Analytics';
import CourseManagement from './pages/admin/CourseManagement';
import CertificationManagement from './pages/admin/CertificationManagement';
import LeaveManagement from './pages/admin/LeaveManagement';
import PlacementManagement from './pages/admin/PlacementManagement';
import FinancialHub from './pages/admin/FinancialHub';
import AuditLog from './pages/admin/AuditLog';
import PlatformCommand from './pages/admin/PlatformCommand';
import SupportHub from './pages/admin/SupportHub';
import BulkOperations from './pages/admin/BulkOperations';
import ExportCenter from './pages/admin/ExportCenter';
import BrandingCustomization from './pages/admin/BrandingCustomization';
import PermissionsControl from './pages/admin/PermissionsControl';
import SecurityCenter from './pages/admin/SecurityCenter';
import NotificationHub from './pages/admin/NotificationHub';
import PlacementAnalytics from './pages/admin/PlacementAnalytics';
import IntegrationHub from './pages/admin/IntegrationHub';
import AdminHelp from './pages/admin/AdminHelp';
import Maintenance from './pages/Maintenance';

// Mentor Pages
import MentorDashboard from './pages/mentor/Dashboard';
import Attendance from './pages/mentor/Attendance';
import MockInterviews from './pages/mentor/MockInterviews';
import TraineeProgress from './pages/mentor/TraineeProgress';
import BatchUpdates from './pages/mentor/BatchUpdates';
import MentorLeave from './pages/mentor/MentorLeave';
import StudentGroups from './pages/mentor/StudentGroups';
import CurriculumManager from './pages/mentor/CurriculumManager';
import MentorPayroll from './pages/mentor/MentorPayroll';
import TaskBoard from './pages/mentor/TaskBoard';
import Announcements from './pages/mentor/Announcements';
import MentorResourceVault from './pages/mentor/Resources';
import CertificationPortal from './pages/mentor/CertificationPortal';
import SessionScheduler from './pages/mentor/SessionScheduler';
import ProjectReview from './pages/mentor/ProjectReview';
import KitTracking from './pages/mentor/KitTracking';
import FeedbackManagement from './pages/mentor/FeedbackManagement';
import ExamCenter from './pages/mentor/ExamCenter';

// Trainee Pages
import TraineeDashboard from './pages/trainee/Dashboard';
import CareerRoadmap from './pages/trainee/CareerRoadmap';
import CertificateWallet from './pages/trainee/CertificateWallet';
import Courses from './pages/trainee/Courses';
import ResumeBuilder from './pages/trainee/resume/ResumeBuilder';
import Community from './pages/trainee/Community';
import DailyUpdates from './pages/trainee/DailyUpdates';
import Extracurriculars from './pages/trainee/Extracurriculars';

// Trainee Games
import GameCenter from './pages/trainee/games/GameCenter';
import RockPaperScissors from './pages/trainee/games/RockPaperScissors';
import MemoryGame from './pages/trainee/games/MemoryGame';
import QuizGame from './pages/trainee/games/QuizGame';

import ChatBuddy from './pages/trainee/chat/ChatBuddy';
import Profile from './pages/trainee/Profile';
import JobPortal from './pages/trainee/JobPortal';
import AssignmentTracker from './pages/trainee/AssignmentTracker';
import TraineeSupport from './pages/trainee/TraineeSupport';
import EventCalendar from './pages/trainee/EventCalendar';
import TraineeResourceVault from './pages/trainee/ResourceVault';

import { useAuth } from './context/AuthContext';
import { useData } from './context/DataContext';
import LoadingScreen from './components/ui/LoadingScreen';

const ProtectedRoute = ({ children, role }) => {
    const { user } = useAuth();
    const { isMaintenanceMode } = useData();

    if (!user) return <Navigate to="/login" replace />;

    if (isMaintenanceMode && user.role !== 'admin') {
        return <Navigate to="/maintenance" replace />;
    }

    if (role && user.role !== role) {
        const roleRedirects = { admin: '/admin', mentor: '/mentor', trainee: '/trainee' };
        return <Navigate to={roleRedirects[user.role] || '/roles'} replace />;
    }

    return children;
};

const GuestRoute = ({ children }) => {
    const { user } = useAuth();

    if (user) {
        const roleRedirects = { admin: '/admin', mentor: '/mentor', trainee: '/trainee' };
        return <Navigate to={roleRedirects[user.role] || '/roles'} replace />;
    }

    return children;
};

// Main App Component

function App() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<GuestRoute><PageMotion><Splash /></PageMotion></GuestRoute>} />
                <Route path="/roles" element={<GuestRoute><PageMotion><RoleSelection /></PageMotion></GuestRoute>} />
                <Route path="/login" element={<GuestRoute><PageMotion><Login /></PageMotion></GuestRoute>} />
                <Route path="/maintenance" element={<PageMotion><Maintenance /></PageMotion>} />

                {/* Admin Routes */}
                <Route path="/admin" element={
                    <ProtectedRoute role="admin">
                        <DashboardLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<AdminDashboard />} />
                    <Route path="trainees" element={<TraineeManagement />} />
                    <Route path="mentors" element={<MentorManagement />} />
                    <Route path="courses" element={<CourseManagement />} />
                    <Route path="attendance" element={<AttendanceLeave />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="certification" element={<CertificationManagement />} />
                    <Route path="leave" element={<LeaveManagement />} />
                    <Route path="placements" element={<PlacementManagement />} />
                    <Route path="finance" element={<FinancialHub />} />
                    <Route path="audit" element={<AuditLog />} />
                    <Route path="command" element={<PlatformCommand />} />
                    <Route path="support" element={<SupportHub />} />
                    <Route path="bulk" element={<BulkOperations />} />
                    <Route path="export" element={<ExportCenter />} />
                    <Route path="branding" element={<BrandingCustomization />} />
                    <Route path="permissions" element={<PermissionsControl />} />
                    <Route path="security" element={<SecurityCenter />} />
                    <Route path="notifications" element={<NotificationHub />} />
                    <Route path="placements/analytics" element={<PlacementAnalytics />} />
                    <Route path="integrations" element={<IntegrationHub />} />
                    <Route path="help" element={<AdminHelp />} />
                </Route>

                {/* Mentor Routes */}
                <Route path="/mentor" element={
                    <ProtectedRoute role="mentor">
                        <DashboardLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<MentorDashboard />} />
                    <Route path="attendance" element={<Attendance />} />
                    <Route path="interviews" element={<MockInterviews />} />
                    <Route path="my-trainees" element={<TraineeProgress />} />
                    <Route path="batch-updates" element={<BatchUpdates />} />
                    <Route path="leave" element={<MentorLeave />} />
                    <Route path="groups" element={<StudentGroups />} />
                    <Route path="curriculum" element={<CurriculumManager />} />
                    <Route path="payroll" element={<MentorPayroll />} />
                    <Route path="tasks" element={<TaskBoard />} />
                    <Route path="community" element={<Community />} />
                    <Route path="announcements" element={<Announcements />} />
                    <Route path="resources" element={<MentorResourceVault />} />
                    <Route path="certifications" element={<CertificationPortal />} />
                    <Route path="sessions" element={<SessionScheduler />} />
                    <Route path="projects" element={<ProjectReview />} />
                    <Route path="kit-tracking" element={<KitTracking />} />
                    <Route path="feedback" element={<FeedbackManagement />} />
                    <Route path="exams" element={<ExamCenter />} />
                </Route>

                {/* Trainee Routes */}
                <Route path="/trainee" element={
                    <ProtectedRoute role="trainee">
                        <DashboardLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<TraineeDashboard />} />
                    <Route path="roadmap" element={<CareerRoadmap />} />

                    {/* Games */}
                    <Route path="games" element={<GameCenter />} />
                    <Route path="games/rps" element={<RockPaperScissors />} />
                    <Route path="games/memory" element={<MemoryGame />} />
                    <Route path="games/quiz" element={<QuizGame />} />

                    <Route path="courses" element={<Courses />} />
                    <Route path="community" element={<Community />} />
                    <Route path="certification" element={<CertificateWallet />} />
                    <Route path="resume" element={<ResumeBuilder />} />
                    <Route path="chat" element={<ChatBuddy />} />
                    <Route path="daily-updates" element={<DailyUpdates />} />
                    <Route path="extracurriculars" element={<Extracurriculars />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="jobs" element={<JobPortal />} />
                    <Route path="tasks" element={<AssignmentTracker />} />
                    <Route path="support" element={<TraineeSupport />} />
                    <Route path="calendar" element={<EventCalendar />} />
                    <Route path="resources" element={<TraineeResourceVault />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AnimatePresence>
    );
}

export default App;
