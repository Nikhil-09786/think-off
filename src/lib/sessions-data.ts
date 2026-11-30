import { TeacherProfile, Session, ClassroomDoubt, ClassroomMessage, PostClassSummary, LearningRequest } from "@/types/sessions";

export const SEED_TEACHERS: TeacherProfile[] = [
  {
    id: "tch_kulkarni",
    name: "Prof. Rajesh Kulkarni",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    headline: "Former IIT Kharagpur Visiting Faculty & DSP Specialist",
    bio: "14+ years coaching B.Tech & GATE scholars in Signals & Systems, Digital Signal Processing, and Applied Fourier Transforms. Known for intuitive visual derivations.",
    institution: "IIT Kharagpur / College of Engineering Pune",
    qualifications: ["M.Tech (Signal Processing, IIT KGP)", "Ph.D. in Computational Acoustics"],
    teachingExperienceYears: 14,
    subjects: ["Computer Science", "Mathematics"],
    specializedTopics: ["Discrete Fourier Transform (DFT)", "FFT Radix-2", "Circular Convolution", "Z-Transforms", "Filter Design"],
    languages: ["English", "Hindi", "Hinglish"],
    rating: 4.96,
    totalReviewsCount: 342,
    totalStudentsTaught: 4850,
    completedSessionsCount: 420,
    verifiedCredentials: true,
    hourlyRateIndividual: 850, // ₹850/hr
    groupClassBaseFee: 1800, // ₹1,800 total for 2 hr class
    perStudentGroupRate: 20, // ₹20/student when 90+ students join!
    availableSlots: [
      { day: "Tomorrow", startTime: "10:00", endTime: "12:00" },
      { day: "Tomorrow", startTime: "16:00", endTime: "18:00" },
      { day: "Friday", startTime: "18:00", endTime: "20:00" }
    ],
    upcomingClassesCount: 3,
    teachingBadges: ["DSP Authority", "Top Rated 2026", "Fast Doubts Responder"]
  },
  {
    id: "tch_shalini",
    name: "Dr. Shalini Sen",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    headline: "Organic Chemistry Specialist & Ex-Kota HOD",
    bio: "Gold medalist in Chemistry. Trained 22 AIR < 100 students in JEE Advanced and NEET. Demystifies complex reaction mechanisms and stereochemistry without rote memorization.",
    institution: "Resonance / Allen Career Institute Alumni",
    qualifications: ["M.Sc. Gold Medalist (DU)", "Ph.D. Synthetic Organic Chemistry"],
    teachingExperienceYears: 11,
    subjects: ["Chemistry"],
    specializedTopics: ["Electrophilic Aromatic Substitution", "Stereochemistry & Isomerism", "Aldol & Cannizzaro Mechanisms", "Coordination Complexes"],
    languages: ["English", "Hinglish"],
    rating: 4.94,
    totalReviewsCount: 289,
    totalStudentsTaught: 3620,
    completedSessionsCount: 310,
    verifiedCredentials: true,
    hourlyRateIndividual: 950,
    groupClassBaseFee: 2200,
    perStudentGroupRate: 30,
    availableSlots: [
      { day: "Today", startTime: "19:00", endTime: "21:00" },
      { day: "Tomorrow", startTime: "14:00", endTime: "16:00" }
    ],
    upcomingClassesCount: 2,
    teachingBadges: ["Kota Pedagogy", "Reaction Mechanism Master"]
  },
  {
    id: "tch_vikram",
    name: "Vikram Malhotra",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    headline: "UPSC GS-II & Constitutional Law Mentor",
    bio: "Advocate & former civil services interview candidate. Specializes in transforming textbook polity into high-scoring analytical Mains essays and ethical dilemma frameworks.",
    institution: "National Law School (NLSIU) Bangalore",
    qualifications: ["B.A. LL.B. (Hons)", "UPSC Mains 3x Cleared"],
    teachingExperienceYears: 8,
    subjects: ["General Studies", "Ethics & Essay"],
    specializedTopics: ["Constitutional Morality", "Judicial Review vs Activism", "Administrative Discretion", "Federal Dynamics"],
    languages: ["English", "Hindi"],
    rating: 4.89,
    totalReviewsCount: 195,
    totalStudentsTaught: 2150,
    completedSessionsCount: 180,
    verifiedCredentials: true,
    hourlyRateIndividual: 800,
    groupClassBaseFee: 1600,
    perStudentGroupRate: 25,
    availableSlots: [
      { day: "Saturday", startTime: "10:00", endTime: "13:00" }
    ],
    upcomingClassesCount: 1,
    teachingBadges: ["Mains Answer Architect", "Polity Specialist"]
  },
  {
    id: "tch_amit",
    name: "Er. Amit Bansal",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    headline: "IIT Delhi Alum & Rotational Mechanics Specialist",
    bio: "Crack tough multi-body dynamics, rolling without slipping, and variable angular momentum with clear Lagrangian and free-body diagram workflows.",
    institution: "IIT Delhi (Mechanical)",
    qualifications: ["B.Tech Mechanical Engineering, IIT Delhi (AIR 142)"],
    teachingExperienceYears: 9,
    subjects: ["Physics"],
    specializedTopics: ["Rotational Dynamics", "Gyroscopic Torque", "Electrodynamics", "Thermodynamic Cycles"],
    languages: ["English", "Hindi", "Hinglish"],
    rating: 4.93,
    totalReviewsCount: 240,
    totalStudentsTaught: 3100,
    completedSessionsCount: 275,
    verifiedCredentials: true,
    hourlyRateIndividual: 900,
    groupClassBaseFee: 2000,
    perStudentGroupRate: 25,
    availableSlots: [
      { day: "Tomorrow", startTime: "17:00", endTime: "19:00" }
    ],
    upcomingClassesCount: 2,
    teachingBadges: ["IIT Alum", "Mechanics Prodigy"]
  }
];

export const SEED_SESSIONS: Session[] = [
  {
    id: "sess_dsp_minor",
    title: "Digital Signal Processing — 5 Topics Minor Exam Crash Prep",
    subject: "Computer Science",
    courseOrExam: "B.Tech ECE/CSE 3rd Year Minor Exam",
    topics: [
      "Discrete Fourier Transform (DFT)",
      "Properties of DFT",
      "Circular Convolution vs Linear",
      "Linear Filtering using DFT",
      "FFT Radix-2 DIT Butterfly"
    ],
    description: "Customized 2-hour crash revision requested by 3rd-year ECE students for tomorrow's minor exam (5 PM to 6 PM). The teacher will derive circular convolution matrix equations and solve 8-point butterfly numericals step by step.",
    sessionType: "group",
    teacherId: "tch_kulkarni",
    teacher: {
      id: "tch_kulkarni",
      name: "Prof. Rajesh Kulkarni",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      headline: "Former IIT Kharagpur Visiting Faculty & DSP Specialist",
      rating: 4.96,
      institution: "IIT Kharagpur / College of Engineering Pune"
    },
    scheduledStartTime: "Tomorrow, 10:00 AM - 12:00 PM IST",
    durationMinutes: 120,
    status: "confirmed",
    maxStudents: 180,
    currentStudentsCount: 94,
    minStudentsRequired: 20,
    pricePerStudent: 25, // ₹25 per student (pooled across 94 students!)
    totalTeacherPayout: 1800,
    language: "Hinglish",
    targetCollegeOrBatch: "ECE & CSE 3rd Year (180 Batch Classmates)",
    matchingScore: 98,
    createdAt: "2 hours ago",
    participants: [
      {
        id: "p_1",
        studentId: "usr_rahul",
        name: "Rahul Sharma",
        username: "rahul_s",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
        joinedAt: "1 hour ago",
        paymentStatus: "paid",
        amountPaid: 25
      },
      {
        id: "p_2",
        studentId: "usr_priya",
        name: "Priya Nair",
        username: "priya_nair",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
        joinedAt: "45 mins ago",
        paymentStatus: "paid",
        amountPaid: 25
      }
    ]
  },
  {
    id: "sess_jee_calculus",
    title: "JEE Advanced Calculus: King's Symmetry & Parameter Differentiation",
    subject: "Mathematics",
    courseOrExam: "JEE Advanced 2025",
    topics: [
      "King's Property Symmetry Pairs",
      "Leibniz Rule for Differentiation under Integral Sign",
      "Definite Integral as Riemann Sum Limits"
    ],
    description: "High-yield mathematical derivations and tricky boundary transformations taught with live step verification. Perfect for students scoring 1800+ on Think-Off.",
    sessionType: "group",
    teacherId: "tch_kulkarni",
    teacher: {
      id: "tch_kulkarni",
      name: "Prof. Rajesh Kulkarni",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      headline: "Former IIT Kharagpur Visiting Faculty & DSP Specialist",
      rating: 4.96,
      institution: "IIT Kharagpur"
    },
    scheduledStartTime: "Tonight, 8:30 PM - 10:00 PM IST",
    durationMinutes: 90,
    status: "live",
    maxStudents: 50,
    currentStudentsCount: 42,
    minStudentsRequired: 10,
    pricePerStudent: 45,
    totalTeacherPayout: 1800,
    language: "English",
    matchingScore: 92,
    createdAt: "1 day ago",
    participants: []
  },
  {
    id: "sess_ai_rotational",
    title: "Adaptive AI Session: Rotational Dynamics & Non-Slip Constraints",
    subject: "Physics",
    courseOrExam: "JEE Advanced / Olympiad Prep",
    topics: [
      "Rolling Without Slipping on Cylindrical Concave Surfaces",
      "Instantaneous Center of Zero Velocity (ICOR)",
      "Normal Reaction vs Theta on Curved Profiles"
    ],
    description: "Personalized AI Teacher session with step-by-step diagnostic checks, equation validation, and immediate counter-example generation.",
    sessionType: "ai",
    teacher: {
      id: "ai_physics",
      name: "Physics AI Master Tutor",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80",
      headline: "Specialized Analytical Physics AI (24/7 Available)",
      rating: 4.98,
      institution: "Think-Off AI Academic Core",
      isAi: true
    },
    scheduledStartTime: "Instant Start (On Demand)",
    durationMinutes: 60,
    status: "confirmed",
    maxStudents: 1,
    currentStudentsCount: 1,
    minStudentsRequired: 1,
    pricePerStudent: 0, // Free AI tutor for Think-Off members
    totalTeacherPayout: 0,
    language: "English",
    matchingScore: 99,
    createdAt: "Just now",
    participants: []
  }
];

export const SEED_CLASSROOM_DOUBTS: ClassroomDoubt[] = [
  {
    id: "dbt_1",
    studentId: "usr_rahul",
    studentName: "Rahul Sharma",
    studentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    questionText: "Why do we require zero-padding condition L + M - 1 <= N for linear convolution to equal circular convolution?",
    latexFormula: "L + M - 1 \\le N",
    topicTag: "Circular Convolution",
    timestamp: "10:14 AM",
    status: "answering",
    upvotes: 45,
    isGroupedRepeated: true,
    groupedCount: 45, // 45 students asked this exact doubt!
    aiSuggestedAnswer: "Linear convolution of length L and M signals produces a sequence of length L + M - 1. If N < L + M - 1, time-domain aliasing (wrap-around) occurs in circular convolution.",
    teacherAnswer: "Exactly right. Without zero-padding to at least L+M-1, the tail of the output wraps around into the first samples because of the modulo-N indexing."
  },
  {
    id: "dbt_2",
    studentId: "usr_priya",
    studentName: "Priya Nair",
    studentAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
    questionText: "In the Radix-2 DIT FFT, how does bit-reversal indexing simplify in-place butterfly memory computation?",
    latexFormula: "W_N^k = e^{-j 2\\pi k / N}",
    topicTag: "FFT Radix-2",
    timestamp: "10:28 AM",
    status: "queue",
    upvotes: 18,
    isGroupedRepeated: false,
    aiSuggestedAnswer: "Bit-reversal orders the input sequence such that each butterfly computation combines inputs situated at constant power-of-2 strides."
  }
];

export const SEED_CLASSROOM_MESSAGES: ClassroomMessage[] = [
  {
    id: "msg_1",
    senderId: "tch_kulkarni",
    senderName: "Prof. Rajesh Kulkarni",
    senderRole: "teacher",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    text: "Welcome everyone! Today we cover all 5 topics for your minor exam tomorrow. I have loaded the interactive whiteboard and syllabus checklist.",
    timestamp: "10:00 AM",
    isPinned: true
  },
  {
    id: "msg_2",
    senderId: "ai_bot",
    senderName: "Think-Off AI Assistant",
    senderRole: "ai_assistant",
    senderAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80",
    text: "AI Note: 45 students asked regarding zero-padding for Circular Convolution. Grouped alert sent to Professor Kulkarni.",
    timestamp: "10:14 AM"
  },
  {
    id: "msg_3",
    senderId: "usr_rahul",
    senderName: "Rahul Sharma",
    senderRole: "student",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    text: "Sir, could you write down the 4-point DFT matrix so we can double-check the signs of +/- j in our answers?",
    timestamp: "10:20 AM"
  }
];

export const SEED_POST_CLASS_SUMMARY: PostClassSummary = {
  sessionId: "sess_dsp_minor",
  sessionTitle: "Digital Signal Processing — 5 Topics Minor Exam Crash Prep",
  subject: "Computer Science",
  teacherName: "Prof. Rajesh Kulkarni",
  durationMinutes: 120,
  attendedStudentsCount: 94,
  topicsCovered: [
    "Discrete Fourier Transform (DFT) Definition & Twiddle Matrix",
    "Properties of DFT (Linearity, Circular Shift, Parseval)",
    "Circular Convolution Matrix Multiplication",
    "Linear Filtering with Overlap-Save & Overlap-Add",
    "Radix-2 DIT FFT 8-Point Butterfly Diagram"
  ],
  importantFormulas: [
    {
      formula: "X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{kn}, \\quad W_N = e^{-j \\frac{2\\pi}{N}}",
      explanation: "Synthesis and analysis pair for N-point finite discrete sequences."
    },
    {
      formula: "y_c[n] = \\sum_{m=0}^{N-1} x[m] h[((n-m))_N]",
      explanation: "Circular convolution formula utilizing periodic extension modulo N."
    },
    {
      formula: "N_{min} = L + M - 1",
      explanation: "Minimum length required to prevent time-domain aliasing when simulating linear convolution via DFT."
    }
  ],
  keyDerivations: [
    {
      title: "Derivation of Circular Time Shift Property",
      steps: [
        "Take x_1[n] = x[((n-m))_N]",
        "Apply DFT definition: X_1[k] = \\sum x[((n-m))_N] W_N^{kn}",
        "Substitute variable p = n - m => n = p + m",
        "Factor out twiddle factor: W_N^{k(p+m)} = W_N^{kp} W_N^{km}",
        "Result: X_1[k] = X[k] W_N^{km}"
      ]
    }
  ],
  aiLectureNotes: `### High-Yield Exam Recap for Tomorrow's Minor
1. **DFT Matrix Symmetry:** The 4x4 DFT matrix has rows [1 1 1 1], [1 -j -1 j], [1 -1 1 -1], [1 j -1 -j]. Remember that multiplying by this matrix is orthogonal.
2. **Convolution Condition:** Always zero-pad input sequences x[n] (length L) and h[n] (length M) to at least L+M-1 before multiplying their DFTs.
3. **FFT Speedup:** Computing an 8-point DFT takes 8^2 = 64 complex multiplications directly, but only (8/2)log2(8) = 12 complex multiplications using the Radix-2 butterfly.`,
  resolvedDoubtsCount: 14,
  unresolvedDoubtsCount: 0,
  practiceQuestions: [
    {
      question: "If x[n] has length 5 and h[n] has length 4, what is the minimum DFT size N to perform linear convolution without aliasing?",
      options: ["N = 5", "N = 8", "N = 9", "N = 20"],
      correctAnswer: "N = 8",
      explanation: "Length required = 5 + 4 - 1 = 8. Since 8 is also a power of 2, Radix-2 FFT can be directly applied."
    },
    {
      question: "What is the value of W_4^2 in a 4-point DFT?",
      options: ["1", "-1", "j", "-j"],
      correctAnswer: "-1",
      explanation: "W_4^2 = e^{-j 2pi * 2 / 4} = e^{-j pi} = -1."
    }
  ],
  generatedAt: "Completed at 12:00 PM"
};
