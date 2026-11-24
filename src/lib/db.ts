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
  SEED_CURRENT_USER, 
  SEED_USERS, 
  SEED_QUESTIONS, 
  SEED_SUBMISSIONS, 
  SEED_CONTESTS, 
  SEED_LEADERBOARDS, 
  SEED_FRIEND_ACTIVITIES, 
  SEED_NOTIFICATIONS 
} from "./seed-data";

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
