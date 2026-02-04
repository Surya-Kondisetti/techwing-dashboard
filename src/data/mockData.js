export const initialUsers = [
    {
        id: 'admin1',
        name: 'Super Admin',
        role: 'admin',
        email: 'admin@techwing.com',
        avatar: 'https://ui-avatars.com/api/?name=Super+Admin&background=FF7600&color=fff'
    },
    {
        id: 'm1',
        name: 'Sarah Mentor',
        role: 'mentor',
        email: 'sarah@techwing.com',
        specialization: 'Java Full Stack',
        availability: 'Free',
        rating: 4.8,
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Mentor&background=FFD400&color=000'
    },
    {
        id: 'm2',
        name: 'David Cloud',
        role: 'mentor',
        email: 'david@techwing.com',
        specialization: 'AWS & DevOps',
        availability: 'Busy',
        rating: 4.9,
        avatar: 'https://ui-avatars.com/api/?name=David+Cloud&background=FFD400&color=000'
    },
    {
        id: 't1',
        name: 'Alice Trainee',
        role: 'trainee',
        email: 'alice@student.com',
        enrolledCourse: 'Java Full Stack',
        progress: 45,
        attendance: 92,
        avatar: 'https://ui-avatars.com/api/?name=Alice+Trainee&background=random'
    },
    {
        id: 't2',
        name: 'Bob Learner',
        role: 'trainee',
        email: 'bob@student.com',
        enrolledCourse: 'AWS + DevOps',
        progress: 20,
        attendance: 85,
        avatar: 'https://ui-avatars.com/api/?name=Bob+Learner&background=random'
    },
    {
        id: 't3',
        name: 'Amit Sharma',
        role: 'trainee',
        email: 'amit@student.com',
        enrolledCourse: 'Java Full Stack',
        progress: 65,
        attendance: 95,
        avatar: 'https://ui-avatars.com/api/?name=Amit+Sharma&background=random'
    },
    {
        id: 't4',
        name: 'Sneha Patil',
        role: 'trainee',
        email: 'sneha@student.com',
        enrolledCourse: 'AWS Cloud Architect',
        progress: 30,
        attendance: 88,
        avatar: 'https://ui-avatars.com/api/?name=Sneha+Patil&background=random'
    },
    {
        id: 't5',
        name: 'Rahul Verma',
        role: 'trainee',
        email: 'rahul@student.com',
        enrolledCourse: 'RedHat Linux',
        progress: 80,
        attendance: 97,
        avatar: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=random'
    },
    {
        id: 't6',
        name: 'Priya Kapoor',
        role: 'trainee',
        email: 'priya@student.com',
        enrolledCourse: 'GenAI Specialist',
        progress: 55,
        attendance: 90,
        avatar: 'https://ui-avatars.com/api/?name=Priya+Kapoor&background=random'
    }
];

export const courses = [
    {
        id: 'c1',
        title: 'Java Full Stack',
        type: 'solo',
        duration: '4 Months',
        modules: ['Core Java', 'Advanced Java', 'Spring Boot', 'React', 'MySQL'],
        students: 120,
        image: 'https://placehold.co/600x400/orange/white?text=Java+FS'
    },
    {
        id: 'c2',
        title: 'AWS Cloud Architect',
        type: 'solo',
        duration: '3 Months',
        modules: ['EC2', 'S3', 'Lambda', 'VPC', 'CloudWatch'],
        students: 85,
        image: 'https://placehold.co/600x400/FFD400/black?text=AWS'
    },
    {
        id: 'c3',
        title: 'RedHat Linux',
        type: 'solo',
        duration: '2 Months',
        modules: ['RHEL 9', 'Scripting', 'Security', 'Networking'],
        students: 40,
        image: 'https://placehold.co/600x400/red/white?text=RedHat'
    },
    {
        id: 'c4',
        title: 'GenAI Specialist',
        type: 'solo',
        duration: '3 Months',
        modules: ['Python', 'LLMs', 'Prompt Engineering', 'LangChain'],
        students: 60,
        image: 'https://placehold.co/600x400/purple/white?text=GenAI'
    },
    {
        id: 'comb1',
        title: 'Full Stack + DevOps',
        type: 'combo',
        duration: '6 Months',
        modules: ['Java FS', 'AWS', 'Docker', 'Kubernetes', 'Jenkins'],
        students: 45,
        image: 'https://placehold.co/600x400/blue/white?text=FS+DevOps'
    }
];

export const stats = {
    totalTrainees: 450,
    placedTrainees: 320,
    totalMentors: 12,
    activeCourses: 8,
    monthlyRevenue: 125000, // Mock currency
    topPerformers: [
        { name: 'Alice Trainee', score: 98, course: 'Java FS' },
        { name: 'John Smith', score: 96, course: 'AWS' },
        { name: 'Emma Wilson', score: 95, course: 'GenAI' },
        { name: 'Bob Learner', score: 92, course: 'DevOps' }
    ]
};

export const banners = [
    { id: 1, title: 'New GenAI Course Launched!', subtitle: 'Enrollments open for Batch 12', color: 'from-purple-500 to-indigo-600' },
    { id: 2, title: 'Placement Drive 2026', subtitle: 'Top MNCs hiring for Java Full Stack', color: 'from-brand-orange to-brand-yellow' },
    { id: 3, title: 'Hackathon Winner', subtitle: 'Congrats to Team TechWing!', color: 'from-green-500 to-emerald-600' }
];

export const mockInterviews = [
    { id: 2, traineeId: 't2', type: 'HR', mentor: 'David Cloud', score: 7.0, date: '2026-01-28', feedback: 'Work on communication skills.' }
];

export const placements = [
    { id: 1, studentName: 'Alice Trainee', company: 'Google', package: '45 LPA', role: 'SDE-I', image: 'https://placehold.co/100x100/orange/white?text=G' },
    { id: 2, studentName: 'John Smith', company: 'Microsoft', package: '42 LPA', role: 'Cloud Engineer', image: 'https://placehold.co/100x100/blue/white?text=M' },
    { id: 3, studentName: 'Emma Wilson', company: 'Amazon', package: '38 LPA', role: 'Full Stack Dev', image: 'https://placehold.co/100x100/black/white?text=A' },
    { id: 4, studentName: 'Bob Learner', company: 'Netflix', package: '50 LPA', role: 'Frontend Eng.', image: 'https://placehold.co/100x100/red/white?text=N' },
    { id: 5, studentName: 'Sarah J.', company: 'Meta', package: '48 LPA', role: 'Data Scientist', image: 'https://placehold.co/100x100/blue/white?text=f' },
    { id: 6, studentName: 'Michael R.', company: 'Apple', package: '44 LPA', role: 'iOS Developer', image: 'https://placehold.co/100x100/gray/white?text=Ap' },
    { id: 7, studentName: 'Priya K.', company: 'Adobe', package: '36 LPA', role: 'UX Designer', image: 'https://placehold.co/100x100/red/white?text=Ad' },
    { id: 8, studentName: 'Rahul V.', company: 'Tesla', package: '55 LPA', role: 'AI Engineer', image: 'https://placehold.co/100x100/red/white?text=T' },
    { id: 9, studentName: 'Jessica L.', company: 'Spotify', package: '32 LPA', role: 'Backend Developer', image: 'https://placehold.co/100x100/green/white?text=S' },
    { id: 10, studentName: 'Arjun M.', company: 'Nvidia', package: '40 LPA', role: 'Hardware Engineer', image: 'https://placehold.co/100x100/green/white?text=Nv' }
];

export const certificationSlots = [
    { id: 1, exam: 'Java Full Stack Certification', date: '2026-02-15', time: '10:00 AM', total: 50, booked: 42, status: 'filling-fast' },
    { id: 2, exam: 'AWS Solutions Architect', date: '2026-02-18', time: '02:00 PM', total: 30, booked: 12, status: 'available' },
    { id: 3, exam: 'RHEL 9 Administration', date: '2026-02-20', time: '11:00 AM', total: 20, booked: 20, status: 'full' }
];
