import fs from "fs";
import path from "path";
import { 
  Question, 
  User, 
  Submission, 
  Contest, 
  LeaderboardEntry, 
  FriendActivity, 
  AppNotification, 
  AiTeacherMessage,
  DiscussionComment,
  AiEvaluation,
  OcrResult
} from "@/types";
import { 
  TeacherProfile, 
  Session, 
  LearningRequest, 
  ClassroomDoubt, 
  ClassroomMessage, 
  PostClassSummary 
} from "@/types/sessions";
import { 
  SEED_CURRENT_USER, 
  SEED_USERS, 
  SEED_QUESTIONS, 
  SEED_SUBMISSIONS, 
  SEED_CONTESTS, 
  SEED_LEADERBOARDS, 
  SEED_FRIEND_ACTIVITIES, 
  SEED_NOTIFICATIONS 
} from "./seed-data";
import { 
  SEED_TEACHERS, 
  SEED_SESSIONS, 
  SEED_CLASSROOM_DOUBTS, 
  SEED_CLASSROOM_MESSAGES, 
  SEED_POST_CLASS_SUMMARY 
} from "./sessions-data";

// In-memory runtime cache backed by optional persistent JSON
interface StorageSchema {
  users: User[];
  currentUser: User;
  questions: Question[];
  submissions: Submission[];
  contests: Contest[];
  leaderboards: LeaderboardEntry[];
  activities: FriendActivity[];
  notifications: AppNotification[];
  discussions: Record<string, DiscussionComment[]>;
  aiTeacherHistory: Record<string, AiTeacherMessage[]>;
  savedQuestionIds: Record<string, string[]>; // userId -> questionIds
  teachers: TeacherProfile[];
  sessions: Session[];
  learningRequests: LearningRequest[];
  classroomDoubts: Record<string, ClassroomDoubt[]>;
  classroomMessages: Record<string, ClassroomMessage[]>;
  postClassSummaries: Record<string, PostClassSummary>;
}

// Global singleton in Node environment
const globalForDb = global as unknown as { __thinkoff_db?: StorageSchema };

function initDatabase(): StorageSchema {
  if (globalForDb.__thinkoff_db) {
    return globalForDb.__thinkoff_db;
  }

  // Create initial state from seed data
  const initialData: StorageSchema = {
    users: [...SEED_USERS],
    currentUser: { ...SEED_CURRENT_USER },
    questions: [...SEED_QUESTIONS],
    submissions: [...SEED_SUBMISSIONS],
    contests: [...SEED_CONTESTS],
    leaderboards: [...SEED_LEADERBOARDS],
    activities: [...SEED_FRIEND_ACTIVITIES],
    notifications: [...SEED_NOTIFICATIONS],
    discussions: {
      q_jee_math_01: [
        {
          id: "disc_1",
          questionId: "q_jee_math_01",
          userId: "usr_priya",
          user: {
            name: "Priya Nair",
            username: "priya_nair",
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
            rating: 2280
          },
          content: "Remember that dividing by $\\cos^2(x)$ works cleanly because $\\sin(x)\\cos(x) / \\cos^2(x) = \\tan(x)$. No complex partial fractions needed!",
          latex: "\\frac{\\sin x \\cos x}{\\cos^2 x} = \\tan x",
          upvotes: 18,
          createdAt: "2 days ago"
        },
        {
          id: "disc_2",
          questionId: "q_jee_math_01",
          userId: "usr_rahul",
          user: {
            name: "Rahul Sharma",
            username: "rahul_s",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
            rating: 1895
          },
          content: "Be very careful about the upper limit when $x \\to \\pi/2$: $\\tan(\\pi/2) \\to +\\infty$. Do not forget $\\tan^{-1}(1/\\sqrt{3}) = \\pi/6$.",
          upvotes: 12,
          createdAt: "1 day ago"
        }
      ]
    },
    aiTeacherHistory: {
      usr_rahul: [
        {
          id: "msg_init",
          role: "assistant",
          content: `Hello Rahul! I am your **Think-Off AI Academic Mentor**. 
I have analyzed your solving patterns:
- **Strongest Domain:** Calculus & Integration (1895 Rating, 92% step accuracy).
- **Recommended Growth Area:** Rotational Dynamics (specifically variable normal reactions on curved paths) and Permutations & Combinations.

How would you like to prepare today? You can ask me to break down any step from your recent submissions, request an Olympiad-grade practice problem, or conduct a timed diagnostic session.`,
          citations: [
            {
              title: "IIT JEE Advanced Syllabus Blueprint",
              source: "Official JEE Advanced Information Brochure",
              excerpt: "Mechanics and Integral Calculus constitute over 48% of total scoring weightage in Paper 1 and Paper 2."
            }
          ],
          suggestedActions: [
            { label: "Diagnose my Integrals submission", action: "diagnose_integrals" },
            { label: "Generate Rotational Dynamics question", action: "gen_rotational_dynamics" },
            { label: "Review Constitutional Morality rubric", action: "explain_polity" }
          ],
          timestamp: "Just now"
        }
      ]
    },
    savedQuestionIds: {
      usr_rahul: ["q_jee_math_01", "q_phy_rot_02"]
    },
    teachers: [...SEED_TEACHERS],
    sessions: [...SEED_SESSIONS],
    learningRequests: [
      {
        id: "req_dsp_minor",
        studentId: "usr_rahul",
        studentName: "Rahul Sharma",
        studentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
        institution: "Allen / College Batch",
        subject: "Computer Science",
        courseOrExam: "Digital Signal Processing Minor Exam",
        topics: [
          { id: "dsp_1", title: "DFT Fundamentals", chapter: "Unit 1", estimatedMinutes: 20, priority: "High", selected: true },
          { id: "dsp_2", title: "Properties of DFT", chapter: "Unit 1", estimatedMinutes: 20, priority: "High", selected: true },
          { id: "dsp_3", title: "Circular Convolution", chapter: "Unit 2", estimatedMinutes: 25, priority: "High", selected: true },
          { id: "dsp_4", title: "Linear Filtering with DFT", chapter: "Unit 2", estimatedMinutes: 20, priority: "Medium", selected: true },
          { id: "dsp_5", title: "Radix-2 FFT DIT Butterfly", chapter: "Unit 3", estimatedMinutes: 25, priority: "High", selected: true }
        ],
        examDate: "Tomorrow at 5:00 PM",
        availableDurationMinutes: 120,
        preferredSessionTime: "Tomorrow 10:00 AM",
        learningObjective: "exam_crash_course",
        teachingMethod: "group",
        budgetPerStudent: 30,
        preferredLanguage: "Hinglish",
        additionalInstructions: "Focus heavily on 8-point butterfly numericals and circular convolution matrix.",
        status: "matched",
        potentialClassmatesCount: 94,
        createdAt: "3 hours ago"
      }
    ],
    classroomDoubts: {
      sess_dsp_minor: [...SEED_CLASSROOM_DOUBTS]
    },
    classroomMessages: {
      sess_dsp_minor: [...SEED_CLASSROOM_MESSAGES]
    },
    postClassSummaries: {
      sess_dsp_minor: { ...SEED_POST_CLASS_SUMMARY }
    }
  };

  globalForDb.__thinkoff_db = initialData;
  return initialData;
}

export const db = initDatabase();

// --- Data Access & Operations Helper Methods ---

export function getQuestions(filter?: {
  feed?: string;
  exam?: string;
  subject?: string;
  difficulty?: string;
  query?: string;
}): Question[] {
  let list = [...db.questions];

  if (filter?.exam && filter.exam !== "All") {
    list = list.filter(q => q.examCategory === filter.exam);
  }
  if (filter?.subject && filter.subject !== "All") {
    list = list.filter(q => q.subject === filter.subject);
  }
  if (filter?.difficulty && filter.difficulty !== "All") {
    list = list.filter(q => q.difficulty === filter.difficulty);
  }
  if (filter?.query && filter.query.trim() !== "") {
    const q = filter.query.toLowerCase();
    list = list.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.statement.toLowerCase().includes(q) ||
      item.topic.toLowerCase().includes(q) ||
      item.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Feed specific ordering
  if (filter?.feed === "Trending") {
    list.sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0));
  } else if (filter?.feed === "New Questions") {
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (filter?.feed === "Unsolved") {
    list.sort((a, b) => a.accuracy - b.accuracy);
  } else {
    // For You / Recommended
    list.sort((a, b) => (b.submissionsCount || 0) - (a.submissionsCount || 0));
  }

  return list;
}

export function getQuestionById(id: string): Question | undefined {
  return db.questions.find(q => q.id === id);
}

export function createQuestion(newQ: Partial<Question>): Question {
  const author = newQ.author || {
    id: db.currentUser.id,
    name: db.currentUser.name,
    username: db.currentUser.username,
    avatar: db.currentUser.avatar,
    verified: true
  };

  const question: Question = {
    id: `q_${Date.now()}`,
    title: newQ.title || "Untitled Problem",
    statement: newQ.statement || "",
    latexFormula: newQ.latexFormula,
    subject: newQ.subject || "Mathematics",
    topic: newQ.topic || "General",
    subtopic: newQ.subtopic,
    examCategory: newQ.examCategory || "JEE Advanced",
    difficulty: newQ.difficulty || "Medium",
    author,
    timeLimitSeconds: newQ.timeLimitSeconds || 600,
    attemptsCount: 0,
    submissionsCount: 0,
    correctCount: 0,
    accuracy: 0,
    topSolvers: [],
    hints: newQ.hints || ["Review standard theorems and symmetry properties."],
    rubric: newQ.rubric || [
      { criterion: "Conceptual Foundation", weight: 40, description: "Correct approach and theorem usage." },
      { criterion: "Intermediate Steps", weight: 40, description: "Step-by-step rigorous derivation." },
      { criterion: "Final Result", weight: 20, description: "Correct answer and units." }
    ],
    expectedAnswer: newQ.expectedAnswer,
    source: newQ.source || "Think-Off Community",
    tags: newQ.tags || ["Academic", "Problem-Solving"],
    createdAt: new Date().toISOString(),
    trendingScore: 70
  };

  db.questions.unshift(question);
  return question;
}

export function getSubmissions(filter?: { questionId?: string; userId?: string }): Submission[] {
  let list = [...db.submissions];
  if (filter?.questionId) {
    list = list.filter(s => s.questionId === filter.questionId);
  }
  if (filter?.userId) {
    list = list.filter(s => s.userId === filter.userId);
  }
  return list.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
}

export function getSubmissionById(id: string): Submission | undefined {
  return db.submissions.find(s => s.id === id);
}

export function toggleSaveQuestion(userId: string, questionId: string): boolean {
  if (!db.savedQuestionIds[userId]) {
    db.savedQuestionIds[userId] = [];
  }
  const index = db.savedQuestionIds[userId].indexOf(questionId);
  if (index >= 0) {
    db.savedQuestionIds[userId].splice(index, 1);
    return false; // Unsaved
  } else {
    db.savedQuestionIds[userId].push(questionId);
    return true; // Saved
  }
}

export function isQuestionSaved(userId: string, questionId: string): boolean {
  return !!(db.savedQuestionIds[userId] && db.savedQuestionIds[userId].includes(questionId));
}

export function getDiscussions(questionId: string): DiscussionComment[] {
  return db.discussions[questionId] || [];
}

export function addDiscussionComment(questionId: string, comment: Partial<DiscussionComment>): DiscussionComment {
  if (!db.discussions[questionId]) {
    db.discussions[questionId] = [];
  }
  const newComment: DiscussionComment = {
    id: `disc_${Date.now()}`,
    questionId,
    userId: db.currentUser.id,
    user: {
      name: db.currentUser.name,
      username: db.currentUser.username,
      avatar: db.currentUser.avatar,
      rating: db.currentUser.overallRating
    },
    content: comment.content || "",
    latex: comment.latex,
    upvotes: 0,
    createdAt: "Just now"
  };

  db.discussions[questionId].unshift(newComment);
  return newComment;
}

export function getLeaderboards(filter?: { subject?: string; timeframe?: string }): LeaderboardEntry[] {
  let list = [...db.leaderboards];
  if (filter?.subject && filter.subject !== "All") {
    // Return ranking sorted for that subject
  }
  return list;
}

export function getContests(): Contest[] {
  return db.contests;
}

export function getNotifications(userId: string): AppNotification[] {
  return db.notifications.filter(n => n.userId === userId);
}

export function markNotificationRead(id: string): void {
  const notif = db.notifications.find(n => n.id === id);
  if (notif) notif.isRead = true;
}

export function getAiTeacherMessages(userId: string): AiTeacherMessage[] {
  return db.aiTeacherHistory[userId] || [];
}

export function addAiTeacherMessage(userId: string, msg: Partial<AiTeacherMessage>): AiTeacherMessage {
  if (!db.aiTeacherHistory[userId]) {
    db.aiTeacherHistory[userId] = [];
  }
  const fullMsg: AiTeacherMessage = {
    id: `aimsg_${Date.now()}`,
    role: msg.role || "user",
    content: msg.content || "",
    citations: msg.citations,
    suggestedActions: msg.suggestedActions,
    timestamp: "Just now"
  };
  db.aiTeacherHistory[userId].push(fullMsg);
  return fullMsg;
}

export function getUserProfile(username: string): User | undefined {
  return db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
}

export function updateCurrentUser(data: Partial<User>): User {
  Object.assign(db.currentUser, data);
  const idx = db.users.findIndex(u => u.id === db.currentUser.id);
  if (idx !== -1) {
    db.users[idx] = { ...db.currentUser };
  }
  return db.currentUser;
}

// --- SESSIONS & TEACHING MODULE DATA ACCESS ---

export function getTeachers(filter?: {
  subject?: string;
  query?: string;
}): TeacherProfile[] {
  let list = [...db.teachers];
  if (filter?.subject && filter.subject !== "All") {
    list = list.filter(t => t.subjects.includes(filter.subject as any));
  }
  if (filter?.query && filter.query.trim() !== "") {
    const q = filter.query.toLowerCase();
    list = list.filter(t => 
      t.name.toLowerCase().includes(q) ||
      t.headline.toLowerCase().includes(q) ||
      t.institution.toLowerCase().includes(q) ||
      t.specializedTopics.some(top => top.toLowerCase().includes(q))
    );
  }
  return list;
}

export function getTeacherById(id: string): TeacherProfile | undefined {
  return db.teachers.find(t => t.id === id);
}

export function getSessions(filter?: {
  subject?: string;
  type?: string;
  status?: string;
}): Session[] {
  let list = [...db.sessions];
  if (filter?.subject && filter.subject !== "All") {
    list = list.filter(s => s.subject === filter.subject);
  }
  if (filter?.type && filter.type !== "All") {
    list = list.filter(s => s.sessionType === filter.type);
  }
  if (filter?.status && filter.status !== "All") {
    list = list.filter(s => s.status === filter.status);
  }
  return list;
}

export function getSessionById(id: string): Session | undefined {
  return db.sessions.find(s => s.id === id);
}

export function createSession(data: Partial<Session>): Session {
  const newSession: Session = {
    id: `sess_${Date.now()}`,
    title: data.title || "Customized Group Revision Class",
    subject: data.subject || "Computer Science",
    courseOrExam: data.courseOrExam || "Minor Examination",
    topics: data.topics || ["Topic 1", "Topic 2"],
    description: data.description || "Customized class covering student-requested topics.",
    sessionType: data.sessionType || "group",
    teacherId: data.teacherId,
    teacher: data.teacher || {
      id: "tch_kulkarni",
      name: "Prof. Rajesh Kulkarni",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      headline: "Former IIT Kharagpur Visiting Faculty & DSP Specialist",
      rating: 4.96,
      institution: "IIT Kharagpur"
    },
    scheduledStartTime: data.scheduledStartTime || "Tomorrow at 10:00 AM",
    durationMinutes: data.durationMinutes || 90,
    status: data.status || "confirmed",
    maxStudents: data.maxStudents || 180,
    currentStudentsCount: data.currentStudentsCount || 1,
    minStudentsRequired: data.minStudentsRequired || 10,
    pricePerStudent: data.pricePerStudent || 25,
    totalTeacherPayout: data.totalTeacherPayout || 1800,
    language: data.language || "Hinglish",
    targetCollegeOrBatch: data.targetCollegeOrBatch,
    matchingScore: 95,
    createdAt: "Just now",
    participants: [
      {
        id: `p_${Date.now()}`,
        studentId: db.currentUser.id,
        name: db.currentUser.name,
        username: db.currentUser.username,
        avatar: db.currentUser.avatar,
        joinedAt: "Just now",
        paymentStatus: "paid",
        amountPaid: data.pricePerStudent || 25
      }
    ]
  };

  db.sessions.unshift(newSession);

  // Initialize classroom queues
  db.classroomDoubts[newSession.id] = [];
  db.classroomMessages[newSession.id] = [
    {
      id: `msg_welcome_${Date.now()}`,
      senderId: "system",
      senderName: "Classroom System",
      senderRole: "ai_assistant",
      senderAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80",
      text: `Live classroom created for "${newSession.title}". The teacher and whiteboard will be ready at ${newSession.scheduledStartTime}.`,
      timestamp: "Just now",
      isPinned: true
    }
  ];

  return newSession;
}

export function joinSession(sessionId: string, studentUser: User): { success: boolean; session?: Session; error?: string } {
  const session = db.sessions.find(s => s.id === sessionId);
  if (!session) {
    return { success: false, error: "Session not found" };
  }

  const existing = session.participants.find(p => p.studentId === studentUser.id);
  if (existing) {
    return { success: true, session };
  }

  if (session.currentStudentsCount >= session.maxStudents) {
    return { success: false, error: "Session is at maximum capacity (180 students)." };
  }

  session.currentStudentsCount += 1;
  // Recalculate price per student if pooled group
  if (session.sessionType === "group" && session.totalTeacherPayout > 0) {
    const pooled = Math.max(15, Math.ceil(session.totalTeacherPayout / session.currentStudentsCount));
    session.pricePerStudent = pooled;
  }

  session.participants.push({
    id: `p_${Date.now()}`,
    studentId: studentUser.id,
    name: studentUser.name,
    username: studentUser.username,
    avatar: studentUser.avatar,
    joinedAt: "Just now",
    paymentStatus: "paid",
    amountPaid: session.pricePerStudent
  });

  // Post notification
  db.notifications.unshift({
    id: `notif_${Date.now()}`,
    userId: studentUser.id,
    title: `Confirmed: ${session.title}`,
    message: `You joined "${session.title}" with ${session.teacher?.name}. Scheduled: ${session.scheduledStartTime}.`,
    type: "contest_live",
    link: `/sessions/${session.id}/live`,
    isRead: false,
    createdAt: "Just now"
  });

  return { success: true, session };
}

export function getLearningRequests(): LearningRequest[] {
  return db.learningRequests;
}

export function createLearningRequest(req: Partial<LearningRequest>): LearningRequest {
  const newReq: LearningRequest = {
    id: `req_${Date.now()}`,
    studentId: db.currentUser.id,
    studentName: db.currentUser.name,
    studentAvatar: db.currentUser.avatar,
    institution: db.currentUser.institution,
    subject: req.subject || "Computer Science",
    courseOrExam: req.courseOrExam || "Minor Examination",
    topics: req.topics || [],
    examDate: req.examDate || "Tomorrow",
    availableDurationMinutes: req.availableDurationMinutes || 90,
    preferredSessionTime: req.preferredSessionTime || "Tomorrow Morning",
    learningObjective: req.learningObjective || "exam_crash_course",
    teachingMethod: req.teachingMethod || "group",
    budgetPerStudent: req.budgetPerStudent || 50,
    preferredLanguage: req.preferredLanguage || "Hinglish",
    additionalInstructions: req.additionalInstructions,
    status: "open",
    potentialClassmatesCount: Math.floor(40 + Math.random() * 80),
    createdAt: "Just now"
  };

  db.learningRequests.unshift(newReq);
  return newReq;
}

export function getClassroomDoubts(sessionId: string): ClassroomDoubt[] {
  return db.classroomDoubts[sessionId] || [];
}

export function submitClassroomDoubt(sessionId: string, doubt: Partial<ClassroomDoubt>): ClassroomDoubt {
  if (!db.classroomDoubts[sessionId]) {
    db.classroomDoubts[sessionId] = [];
  }

  const newDoubt: ClassroomDoubt = {
    id: `dbt_${Date.now()}`,
    studentId: db.currentUser.id,
    studentName: db.currentUser.name,
    studentAvatar: db.currentUser.avatar,
    questionText: doubt.questionText || "",
    latexFormula: doubt.latexFormula,
    topicTag: doubt.topicTag || "General",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    status: "queue",
    upvotes: 1,
    isGroupedRepeated: false
  };

  db.classroomDoubts[sessionId].unshift(newDoubt);
  return newDoubt;
}

export function resolveClassroomDoubt(sessionId: string, doubtId: string, answer: string): void {
  const list = db.classroomDoubts[sessionId] || [];
  const d = list.find(item => item.id === doubtId);
  if (d) {
    d.status = "resolved";
    d.teacherAnswer = answer;
  }
}

export function getClassroomMessages(sessionId: string): ClassroomMessage[] {
  return db.classroomMessages[sessionId] || [];
}

export function sendClassroomMessage(sessionId: string, msg: Partial<ClassroomMessage>): ClassroomMessage {
  if (!db.classroomMessages[sessionId]) {
    db.classroomMessages[sessionId] = [];
  }

  const newMsg: ClassroomMessage = {
    id: `msg_${Date.now()}`,
    senderId: msg.senderId || db.currentUser.id,
    senderName: msg.senderName || db.currentUser.name,
    senderRole: msg.senderRole || "student",
    senderAvatar: msg.senderAvatar || db.currentUser.avatar,
    text: msg.text || "",
    latex: msg.latex,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isPinned: msg.isPinned || false
  };

  db.classroomMessages[sessionId].push(newMsg);
  return newMsg;
}

export function getPostClassSummary(sessionId: string): PostClassSummary | undefined {
  if (db.postClassSummaries[sessionId]) {
    return db.postClassSummaries[sessionId];
  }
  // Return default structured summary for completed session
  const session = db.sessions.find(s => s.id === sessionId);
  if (!session) return undefined;

  return {
    sessionId: session.id,
    sessionTitle: session.title,
    subject: session.subject,
    teacherName: session.teacher?.name || "Specialized Faculty",
    durationMinutes: session.durationMinutes,
    attendedStudentsCount: session.currentStudentsCount,
    topicsCovered: session.topics,
    importantFormulas: [
      { formula: "X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{kn}", explanation: "Synthesis and analysis formula" }
    ],
    keyDerivations: [
      { title: "Circular Convolution Zero-Padding Invariance", steps: ["L + M - 1 <= N"] }
    ],
    aiLectureNotes: `### Core Takeaways\nAll requested topics covered for examination readiness.`,
    resolvedDoubtsCount: 12,
    unresolvedDoubtsCount: 0,
    practiceQuestions: [],
    generatedAt: "Completed"
  };
}
