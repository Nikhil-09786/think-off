import { Subject, ExamCategory } from "./index";
export type { Subject, ExamCategory };

export type SessionType = "individual" | "group" | "ai" | "hybrid";
export type SessionStatus = "requested" | "confirmed" | "live" | "completed" | "cancelled";
export type TeachingStyle = "concept_from_scratch" | "exam_crash_course" | "problem_solving" | "doubt_clearing" | "derivations_focus";
export type SessionLanguage = "English" | "Hindi" | "Hinglish" | "Tamil" | "Telugu" | "Bengali" | "Marathi";

export interface TeacherProfile {
  id: string;
  name: string;
  avatar: string;
  headline: string;
  bio: string;
  institution: string;
  qualifications: string[];
  teachingExperienceYears: number;
  subjects: Subject[];
  specializedTopics: string[];
  languages: SessionLanguage[];
  rating: number; // e.g. 4.92
  totalReviewsCount: number;
  totalStudentsTaught: number;
  completedSessionsCount: number;
  verifiedCredentials: boolean;
  hourlyRateIndividual: number; // INR ₹
  groupClassBaseFee: number; // INR ₹ (base rate for group)
  perStudentGroupRate: number; // INR ₹ (calculated e.g. ₹25/student)
  availableSlots: {
    day: string;
    startTime: string; // "17:00"
    endTime: string; // "21:00"
  }[];
  upcomingClassesCount: number;
  teachingBadges: string[];
}

export interface ExtractedSyllabusTopic {
  id: string;
  title: string;
  chapter: string;
  estimatedMinutes: number;
  priority: "High" | "Medium" | "Low";
  prerequisites?: string[];
  keyDerivations?: string[];
  selected?: boolean;
}

export interface LearningRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  institution?: string;
  subject: Subject;
  courseOrExam: string; // e.g., "Digital Signal Processing Minor 2" or "JEE Advanced"
  topics: ExtractedSyllabusTopic[];
  examDate?: string; // e.g., "Tomorrow at 5:00 PM"
  availableDurationMinutes: number; // e.g. 120 minutes
  preferredSessionTime: string; // e.g. "Tomorrow 10:00 AM - 12:00 PM"
  learningObjective: TeachingStyle;
  teachingMethod: SessionType;
  budgetPerStudent: number; // INR ₹
  preferredLanguage: SessionLanguage;
  additionalInstructions?: string;
  status: "open" | "matched" | "booked" | "completed";
  assignedTeacherId?: string;
  potentialClassmatesCount?: number;
  createdAt: string;
}

export interface SessionParticipant {
  id: string;
  studentId: string;
  name: string;
  username: string;
  avatar: string;
  joinedAt: string;
  paymentStatus: "paid" | "free" | "pending";
  amountPaid: number;
}

export interface ClassroomDoubt {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  questionText: string;
  latexFormula?: string;
  topicTag: string;
  timestamp: string;
  status: "queue" | "answering" | "resolved" | "grouped";
  upvotes: number;
  aiSuggestedAnswer?: string;
  teacherAnswer?: string;
  isGroupedRepeated?: boolean;
  groupedCount?: number; // e.g. 45 students asked this same doubt
}

export interface ClassroomMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: "teacher" | "student" | "ai_assistant";
  senderAvatar: string;
  text: string;
  latex?: string;
  timestamp: string;
  isPinned?: boolean;
}

export interface Session {
  id: string;
  title: string;
  subject: Subject;
  courseOrExam: string;
  topics: string[];
  description: string;
  sessionType: SessionType;
  teacherId?: string;
  teacher?: {
    id: string;
    name: string;
    avatar: string;
    headline: string;
    rating: number;
    institution: string;
    isAi?: boolean;
  };
  scheduledStartTime: string;
  durationMinutes: number;
  status: SessionStatus;
  maxStudents: number;
  currentStudentsCount: number;
  minStudentsRequired: number;
  pricePerStudent: number; // in INR
  totalTeacherPayout: number; // in INR
  language: SessionLanguage;
  participants: SessionParticipant[];
  matchingScore?: number; // 94% match for your syllabus
  targetCollegeOrBatch?: string; // "ECE 3rd Year - Minor Exam Batch"
  createdAt: string;
}

export interface PostClassSummary {
  sessionId: string;
  sessionTitle: string;
  subject: Subject;
  teacherName: string;
  durationMinutes: number;
  attendedStudentsCount: number;
  topicsCovered: string[];
  importantFormulas: { formula: string; explanation: string }[];
  keyDerivations: { title: string; steps: string[] }[];
  aiLectureNotes: string;
  resolvedDoubtsCount: number;
  unresolvedDoubtsCount: number;
  practiceQuestions: {
    question: string;
    options?: string[];
    correctAnswer: string;
    explanation: string;
  }[];
  generatedAt: string;
}
