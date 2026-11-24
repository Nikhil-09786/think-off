export type ExamCategory = 
  | "JEE Advanced"
  | "JEE Main"
  | "NEET"
  | "UPSC"
  | "GATE"
  | "SSC"
  | "Banking"
  | "Olympiad"
  | "Foundation";

export type Subject = 
  | "Mathematics"
  | "Physics"
  | "Chemistry"
  | "Biology"
  | "General Studies"
  | "Computer Science"
  | "Reasoning"
  | "Ethics & Essay";

export type Difficulty = "Easy" | "Medium" | "Hard" | "Olympiad";

export interface UserRating {
  subject: Subject;
  rating: number; // Elo e.g. 1500, 1840, 2150
  rank: number;
  highestRating: number;
  history: { date: string; rating: number; delta: number; submissionId: string }[];
}

export interface User {
  id: string;
  name: string;
  username: string; // e.g. rahul_s
  email: string;
  avatar: string;
  bio?: string;
  country: string;
  state: string;
  institution?: string;
  educationLevel: string;
  examCategory: ExamCategory;
  subjectsOfInterest: Subject[];
  areasOfExpertise: string[];
  ratings: Record<string, UserRating>; // subject -> rating
  overallRating: number;
  globalRank: number;
  countryRank: number;
  stateRank: number;
  examRank: number;
  totalSubmissions: number;
  correctSubmissions: number;
  accuracyRate: number; // percentage e.g. 84.5
  streakDays: number;
  avgSolvingTimeSeconds: number;
  strongTopics: string[];
  weakTopics: string[];
  joinedAt: string;
  verifiedIdentity: boolean;
  isAdmin?: boolean;
}

export interface Question {
  id: string;
  title: string;
  statement: string; // LaTeX enabled markdown
  latexFormula?: string;
  diagramUrl?: string;
  subject: Subject;
  topic: string;
  subtopic?: string;
  examCategory: ExamCategory;
  difficulty: Difficulty;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  timeLimitSeconds: number; // e.g. 600 (10 mins)
  attemptsCount: number;
  submissionsCount: number;
  correctCount: number;
  accuracy: number;
  topSolvers: {
    username: string;
    avatar: string;
    timeTaken: string;
    accuracy: number;
  }[];
  hints: string[];
  rubric: {
    criterion: string;
    weight: number;
    description: string;
  }[];
  expectedAnswer?: string;
  sampleApproachNotes?: string;
  source?: string; // e.g. "JEE Advanced 2023 Paper 1"
  tags: string[];
  createdAt: string;
  trendingScore?: number;
}

export interface OcrResult {
  rawText: string;
  confidence: number; // 0 to 1
  detectedFormulas: string[];
  pageCount: number;
  detectedSteps: string[];
  processingTimeMs: number;
}

export interface EvaluationStep {
  stepNumber: number;
  title: string;
  status: "correct" | "minor_error" | "incorrect" | "skipped";
  deductionPoints: number;
  comment: string;
  studentWorking: string;
  correctWorking: string;
}

export interface AiEvaluation {
  status: "verified" | "ai_evaluated" | "under_review";
  overallScore: number; // 0 to 100
  accuracyScore: number;
  reasoningScore: number;
  completenessScore: number;
  clarityScore: number;
  methodEfficiencyScore: number;
  finalAnswerCorrect: boolean;
  steps: EvaluationStep[];
  strengths: string[];
  weaknesses: string[];
  alternativeApproach: string;
  suggestedResources: { title: string; source: string; url?: string }[];
  evaluatedAt: string;
  modelConfidence: number;
}

export interface Submission {
  id: string;
  questionId: string;
  questionTitle: string;
  subject: Subject;
  topic: string;
  examCategory: ExamCategory;
  difficulty: Difficulty;
  userId: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    overallRating: number;
  };
  solutionType: "typed" | "handwritten";
  typedContent?: string;
  handwrittenPages?: string[]; // image URLs or base64 data URLs
  timeTakenSeconds: number;
  ocrResult?: OcrResult;
  aiEvaluation: AiEvaluation;
  ratingDelta: number; // e.g. +24
  newRating: number;
  submittedAt: string;
  isPublic: boolean;
  upvotesCount: number;
  disputeRequested?: boolean;
  disputeReason?: string;
}

export interface FriendRequest {
  id: string;
  fromUser: { id: string; name: string; username: string; avatar: string; rating: number };
  toUserId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface FriendActivity {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  type: "solved_question" | "rating_up" | "streak_milestone" | "contest_top";
  title: string;
  description: string;
  questionId?: string;
  ratingChange?: number;
  timestamp: string;
}

export interface Contest {
  id: string;
  title: string;
  description: string;
  examCategory: ExamCategory;
  subjects: Subject[];
  startTime: string; // ISO
  endTime: string;
  durationMinutes: number;
  questionsCount: number;
  questions: string[]; // question IDs
  participantsCount: number;
  difficulty: Difficulty;
  prizeOrBadge: string;
  status: "upcoming" | "live" | "ended";
  leaderboardTop?: { rank: number; username: string; score: number; timeTaken: string }[];
}

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    institution?: string;
    state: string;
  };
  overallRating: number;
  subjectRating: number;
  solvedCount: number;
  accuracyRate: number;
  ratingChange7d: number;
  tier: "Grandmaster" | "Master" | "Candidate Master" | "Expert" | "Specialist" | "Apprentice";
}

export interface DiscussionComment {
  id: string;
  questionId: string;
  userId: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    rating: number;
  };
  content: string;
  latex?: string;
  upvotes: number;
  hasUserUpvoted?: boolean;
  createdAt: string;
  replies?: DiscussionComment[];
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "submission_evaluated" | "rating_change" | "friend_request" | "contest_live" | "challenge_received" | "discussion_reply";
  link: string;
  isRead: boolean;
  createdAt: string;
}

export interface AiTeacherMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { title: string; source: string; excerpt: string }[];
  suggestedActions?: { label: string; action: string }[];
  timestamp: string;
}
