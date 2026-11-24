import { Question, User, Submission, Contest, LeaderboardEntry, FriendActivity, AppNotification } from "@/types";

export const SEED_CURRENT_USER: User = {
  id: "usr_rahul",
  name: "Rahul Sharma",
  username: "rahul_s",
  email: "rahul.sharma@thinkoff.edu",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
  bio: "JEE Advanced 2025 Aspirant | Focused on Calculus & Electrodynamics | Speed & Step Precision",
  country: "India",
  state: "Rajasthan",
  institution: "Allen Career Institute, Kota",
  educationLevel: "Class 12 / Drop Year",
  examCategory: "JEE Advanced",
  subjectsOfInterest: ["Mathematics", "Physics", "Chemistry"],
  areasOfExpertise: ["Calculus", "Rotational Dynamics", "Stereochemistry"],
  overallRating: 1840,
  ratings: {
    Mathematics: {
      subject: "Mathematics",
      rating: 1895,
      rank: 42,
      highestRating: 1920,
      history: [
        { date: "2026-11-01", rating: 1780, delta: 25, submissionId: "sub_1" },
        { date: "2026-11-08", rating: 1815, delta: 35, submissionId: "sub_2" },
        { date: "2026-11-15", rating: 1870, delta: 55, submissionId: "sub_3" },
        { date: "2026-11-22", rating: 1895, delta: 25, submissionId: "sub_4" }
      ]
    },
    Physics: {
      subject: "Physics",
      rating: 1820,
      rank: 68,
      highestRating: 1845,
      history: [
        { date: "2026-11-05", rating: 1750, delta: 30, submissionId: "sub_p1" },
        { date: "2026-11-18", rating: 1820, delta: 70, submissionId: "sub_p2" }
      ]
    },
    Chemistry: {
      subject: "Chemistry",
      rating: 1740,
      rank: 114,
      highestRating: 1760,
      history: [
        { date: "2026-11-10", rating: 1720, delta: 10, submissionId: "sub_c1" },
        { date: "2026-11-20", rating: 1740, delta: 20, submissionId: "sub_c2" }
      ]
    }
  },
  globalRank: 128,
  countryRank: 84,
  stateRank: 12,
  examRank: 39,
  totalSubmissions: 68,
  correctSubmissions: 58,
  accuracyRate: 85.3,
  streakDays: 14,
  avgSolvingTimeSeconds: 412,
  strongTopics: ["Definite Integrals", "Rotational Dynamics", "Organic Mechanisms"],
  weakTopics: ["Permutations & Combinations", "Thermodynamics", "Coordination Compounds"],
  joinedAt: "2026-08-15T10:00:00Z",
  verifiedIdentity: true,
  isAdmin: true
};

export const SEED_USERS: User[] = [
  SEED_CURRENT_USER,
  {
    id: "usr_priya",
    name: "Priya Nair",
    username: "priya_nair",
    email: "priya@thinkoff.edu",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
    bio: "IISc Aspirant | Olympiad Gold Medalist 2025 | Math proofs & elegant solutions",
    country: "India",
    state: "Karnataka",
    institution: "National Public School, Bangalore",
    educationLevel: "Class 12",
    examCategory: "JEE Advanced",
    subjectsOfInterest: ["Mathematics", "Physics"],
    areasOfExpertise: ["Number Theory", "Modern Physics"],
    overallRating: 2210,
    ratings: {
      Mathematics: { subject: "Mathematics", rating: 2280, rank: 3, highestRating: 2310, history: [] },
      Physics: { subject: "Physics", rating: 2140, rank: 11, highestRating: 2160, history: [] }
    },
    globalRank: 7,
    countryRank: 4,
    stateRank: 1,
    examRank: 2,
    totalSubmissions: 142,
    correctSubmissions: 135,
    accuracyRate: 95.1,
    streakDays: 42,
    avgSolvingTimeSeconds: 298,
    strongTopics: ["Abstract Algebra", "Electrodynamics"],
    weakTopics: ["Inorganic Chemistry"],
    joinedAt: "2026-06-10T10:00:00Z",
    verifiedIdentity: true
  },
  {
    id: "usr_arjun",
    name: "Arjun Verma",
    username: "arjun_v",
    email: "arjun@thinkoff.edu",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    bio: "UPSC CSE 2026 | Analytical essays & constitutional case studies",
    country: "India",
    state: "Delhi",
    institution: "St. Stephen's College, Delhi",
    educationLevel: "Graduate",
    examCategory: "UPSC",
    subjectsOfInterest: ["General Studies", "Ethics & Essay"],
    areasOfExpertise: ["Polity & Governance", "International Relations"],
    overallRating: 2040,
    ratings: {
      "General Studies": { subject: "General Studies", rating: 2090, rank: 9, highestRating: 2120, history: [] },
      "Ethics & Essay": { subject: "Ethics & Essay", rating: 1990, rank: 18, highestRating: 2010, history: [] }
    },
    globalRank: 24,
    countryRank: 16,
    stateRank: 3,
    examRank: 5,
    totalSubmissions: 94,
    correctSubmissions: 82,
    accuracyRate: 87.2,
    streakDays: 28,
    avgSolvingTimeSeconds: 720,
    strongTopics: ["Federal Structure", "Administrative Ethics"],
    weakTopics: ["Environmental Geography"],
    joinedAt: "2026-05-12T10:00:00Z",
    verifiedIdentity: true
  },
  {
    id: "usr_ananya",
    name: "Ananya Iyer",
    username: "ananya_ai",
    email: "ananya@thinkoff.edu",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
    bio: "NEET All-India Top 50 hopeful | Speed biological pathways & organic clarity",
    country: "India",
    state: "Tamil Nadu",
    institution: "Sri Chaitanya, Chennai",
    educationLevel: "Class 12",
    examCategory: "NEET",
    subjectsOfInterest: ["Biology", "Chemistry", "Physics"],
    areasOfExpertise: ["Endocrinology", "Bioenergetics"],
    overallRating: 1980,
    ratings: {
      Biology: { subject: "Biology", rating: 2110, rank: 8, highestRating: 2130, history: [] },
      Chemistry: { subject: "Chemistry", rating: 1910, rank: 45, highestRating: 1930, history: [] }
    },
    globalRank: 48,
    countryRank: 32,
    stateRank: 4,
    examRank: 12,
    totalSubmissions: 110,
    correctSubmissions: 98,
    accuracyRate: 89.1,
    streakDays: 31,
    avgSolvingTimeSeconds: 185,
    strongTopics: ["Human Physiology", "Genetics"],
    weakTopics: ["Organic Conversions"],
    joinedAt: "2026-07-01T10:00:00Z",
    verifiedIdentity: true
  }
];

export const SEED_QUESTIONS: Question[] = [
  {
    id: "q_jee_math_01",
    title: "Non-trivial Definite Integral with Parameter Symmetry",
    statement: `Evaluate the definite integral:

$$I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2(x)}{1 + \\sin(x)\\cos(x)} \\, dx$$

Prove whether $I = \\frac{\\pi}{3\\sqrt{3}}$ or determine its exact closed-form value using King's Property and algebraic substitution. Show all intermediate symmetry steps clearly.`,
    latexFormula: "I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2(x)}{1 + \\sin(x)\\cos(x)} dx",
    subject: "Mathematics",
    topic: "Definite Integration",
    subtopic: "King's Symmetry & Rationalization",
    examCategory: "JEE Advanced",
    difficulty: "Hard",
    author: {
      id: "usr_priya",
      name: "Priya Nair",
      username: "priya_nair",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    timeLimitSeconds: 600,
    attemptsCount: 1420,
    submissionsCount: 890,
    correctCount: 412,
    accuracy: 46.3,
    topSolvers: [
      { username: "priya_nair", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80", timeTaken: "03:45", accuracy: 100 },
      { username: "rahul_s", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80", timeTaken: "04:12", accuracy: 96 }
    ],
    hints: [
      "Apply King's property: $\\int_{a}^{b} f(x) dx = \\int_{a}^{b} f(a+b-x) dx$. Note that $\\sin(\\frac{\\pi}{2}-x) = \\cos(x)$.",
      "Sum the two integrals to obtain $2I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2(x) + \\cos^2(x)}{1 + \\sin(x)\\cos(x)} dx = \\int_{0}^{\\frac{\\pi}{2}} \\frac{1}{1 + \\sin(x)\\cos(x)} dx$.",
      "Divide numerator and denominator by $\\cos^2(x)$ to convert into $\\sec^2(x)$ and substitute $t = \\tan(x)$."
    ],
    rubric: [
      { criterion: "Application of King's Symmetry", weight: 25, description: "Correct substitution of (pi/2 - x) and pairing sum." },
      { criterion: "Algebraic simplification & substitution", weight: 35, description: "Dividing by cos^2(x) and substituting t = tan(x) with correct limits." },
      { criterion: "Complete integration & exact constant", weight: 40, description: "Completing the square in quadratic denominator and final numerical evaluation." }
    ],
    expectedAnswer: "I = \\frac{\\pi}{3\\sqrt{3}}",
    sampleApproachNotes: "Divide numerator and denominator by cos^2 x, substitute t = tan x, transform to dt/(t^2 + t + 1) and use standard inverse tangent formula.",
    source: "JEE Advanced 2022 Variant & Irodov-Math Analogue",
    tags: ["Calculus", "Definite Integrals", "King's Rule", "IIT-JEE"],
    createdAt: "2026-11-20T14:30:00Z",
    trendingScore: 98
  },
  {
    id: "q_phy_rot_02",
    title: "Rolling Without Slipping on a Variable Concave Profile",
    statement: `A solid uniform cylinder of mass $M$ and radius $R$ rolls without slipping from rest down an inner cylindrical surface of curvature radius $3R$.

1. Formulate the equation of motion using the Lagrangian or Torque-Momentum method.
2. Find the normal reaction exerted by the curved surface on the cylinder as a function of the angle $\\theta$ from the vertical.
3. Compute the minimum coefficient of static friction $\\mu_s$ required to prevent slipping at $\\theta = 45^\\circ$.`,
    latexFormula: "N(\\theta) = Mg\\left( \\frac{7\\cos(\\theta) - 4}{3} \\right)",
    subject: "Physics",
    topic: "Rotational Dynamics",
    subtopic: "Pure Rolling on Cylindrical Surfaces",
    examCategory: "JEE Advanced",
    difficulty: "Hard",
    author: {
      id: "usr_rahul",
      name: "Rahul Sharma",
      username: "rahul_s",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    timeLimitSeconds: 720,
    attemptsCount: 1105,
    submissionsCount: 620,
    correctCount: 224,
    accuracy: 36.1,
    topSolvers: [
      { username: "priya_nair", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80", timeTaken: "05:22", accuracy: 98 }
    ],
    hints: [
      "The effective trajectory radius of the cylinder's center of mass is $(3R - R) = 2R$.",
      "Write conservation of energy: $Mg(2R)(1 - \\cos\\theta) = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} I_{cm} \\omega^2$. Use $I_{cm} = \\frac{1}{2} M R^2$ and $v_{cm} = R\\omega$.",
      "Centripetal acceleration is toward the curvature center: $N - Mg\\cos\\theta = \\frac{M v_{cm}^2}{2R}$."
    ],
    rubric: [
      { criterion: "Kinematic constraint of rolling", weight: 20, description: "Accounting for the trajectory radius (3R - R = 2R)." },
      { criterion: "Energy conservation & velocity of COM", weight: 30, description: "Correct kinetic energy formulation including rotational inertia." },
      { criterion: "Normal force and friction calculation", weight: 50, description: "Newton's second law along radial and tangential directions." }
    ],
    expectedAnswer: "N(\\theta) = \\frac{7}{3}Mg\\cos\\theta - \\frac{4}{3}Mg",
    source: "Advanced Physics Mechanics Olympiad / JEE Advanced 2018",
    tags: ["Mechanics", "Rigid Body", "Rolling", "Torque"],
    createdAt: "2026-11-21T09:15:00Z",
    trendingScore: 92
  },
  {
    id: "q_upsc_polity_03",
    title: "Constitutional Morality vs Majoritarian Mandate",
    statement: `Discuss how the doctrine of **'Constitutional Morality'** as articulated by Dr. B.R. Ambedkar and reaffirmed by the Supreme Court of India in cases such as *Navtej Singh Johar* and *Sabarimala* acts as a bulwark against majoritarian excess.

Structure your solution:
1. Historical lineage & Ambedkar's conception in Constituent Assembly debates.
2. Judicial evolution & shift from popular morality to constitutional morality.
3. Analysis of checks and balances in diverse socio-religious contexts.
4. Concluding synthesis on institutional endurance.`,
    subject: "General Studies",
    topic: "Indian Polity & Governance",
    subtopic: "Constitutional Law & Jurisprudence",
    examCategory: "UPSC",
    difficulty: "Medium",
    author: {
      id: "usr_arjun",
      name: "Arjun Verma",
      username: "arjun_v",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    timeLimitSeconds: 900,
    attemptsCount: 840,
    submissionsCount: 512,
    correctCount: 380,
    accuracy: 74.2,
    topSolvers: [
      { username: "arjun_v", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80", timeTaken: "08:14", accuracy: 94 }
    ],
    hints: [
      "Cite Dr. Ambedkar's speech from 4th November 1948: 'Constitutional morality is not a natural sentiment. It has to be cultivated.'",
      "Contrast George Grote's English classical view with the Indian transformative constitutionalism context.",
      "Emphasize Article 14, 19, and 21 as non-negotiable baselines that cannot be overturned by legislative numerical dominance."
    ],
    rubric: [
      { criterion: "Conceptual articulation of Constitutional Morality", weight: 30, description: "Ambedkar's speech reference and Grote's premise." },
      { criterion: "Judicial case references", weight: 30, description: "Navtej Johar, Sabarimala, Puttaswamy privacy judgment." },
      { criterion: "Critical balance & administrative implications", weight: 40, description: "How civil servants resolve friction between popular sentiment and constitutional fidelity." }
    ],
    expectedAnswer: "Balanced analytical framework affirming rule of law over mob sentiment.",
    source: "UPSC Civil Services Mains GS-II Analytical Framework",
    tags: ["Polity", "Governance", "Supreme Court", "UPSC Mains"],
    createdAt: "2026-11-22T16:00:00Z",
    trendingScore: 89
  },
  {
    id: "q_neet_bio_04",
    title: "Countercurrent Multiplier and Vasa Recta Dynamics in Juxtamedullary Nephrons",
    statement: `Explain with an exact ionic osmolarity gradient map:

1. How the differential permeabilities of the descending and ascending limbs of the Loop of Henle generate an osmolar gradient from 300 mOsm/L at the cortex to 1200 mOsm/L in the deep medulla.
2. The physiological role of urea recycling through the collecting duct.
3. Why the hairpin geometry of Vasa Recta preserves the medullary gradient rather than washing it out.`,
    subject: "Biology",
    topic: "Human Physiology",
    subtopic: "Excretory Products and Their Elimination",
    examCategory: "NEET",
    difficulty: "Medium",
    author: {
      id: "usr_ananya",
      name: "Ananya Iyer",
      username: "ananya_ai",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    timeLimitSeconds: 480,
    attemptsCount: 2200,
    submissionsCount: 1650,
    correctCount: 1180,
    accuracy: 71.5,
    topSolvers: [
      { username: "ananya_ai", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80", timeTaken: "02:40", accuracy: 98 }
    ],
    hints: [
      "Descending limb is permeable to water via aquaporin-1 but impermeable to NaCl.",
      "Thick ascending limb actively cotransports Na+-K+-2Cl- (NKCC2) into the interstitium.",
      "Vasa recta acts as a countercurrent exchanger with sluggish blood flow, maintaining passive equilibrium without bulk fluid transport."
    ],
    rubric: [
      { criterion: "Osmolarity values cortex to papilla", weight: 25, description: "300 to 1200 mOsm/L." },
      { criterion: "Permeability distinction per limb", weight: 35, description: "Active transport in thick ascending vs passive water efflux in descending." },
      { criterion: "Vasa recta countercurrent exchange", weight: 40, description: "Hairpin passive diffusion preserving the hypertonic core." }
    ],
    expectedAnswer: "Comprehensive physiological explanation with osmolar map 300 to 1200 mOsm/L.",
    source: "NCERT Class 11 Chapter 19 & AIIMS Medical Entrance",
    tags: ["Physiology", "Nephrology", "NEET", "Countercurrent"],
    createdAt: "2026-11-23T11:20:00Z",
    trendingScore: 95
  },
  {
    id: "q_gate_cs_05",
    title: "Optimal Substructure in Dynamic Graph Reachability",
    statement: `Let $G = (V, E)$ be a directed acyclic graph (DAG) where each vertex $v \\in V$ has a computational weight $w(v) > 0$.

Design an $O(|V| + |E|)$ algorithm to determine for every pair of source-sink paths whether the maximum weight path retains invariant topological ordering under edge deletion.
State the recurrence relation, topological sorting pipeline, and prove runtime complexity.`,
    latexFormula: "DP[u] = w(u) + \\max_{(u, v) \\in E} DP[v]",
    subject: "Computer Science",
    topic: "Algorithms",
    subtopic: "Dynamic Programming on DAGs",
    examCategory: "GATE",
    difficulty: "Hard",
    author: {
      id: "usr_priya",
      name: "Priya Nair",
      username: "priya_nair",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    timeLimitSeconds: 600,
    attemptsCount: 780,
    submissionsCount: 420,
    correctCount: 165,
    accuracy: 39.2,
    topSolvers: [
      { username: "priya_nair", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80", timeTaken: "04:10", accuracy: 96 }
    ],
    hints: [
      "Kahn's algorithm or DFS yields reverse topological order in linear time $O(|V| + |E|)$.",
      "Process vertices in reverse topological order so all out-neighbors $v$ of $u$ have their $DP[v]$ solved.",
      "Edge deletion invariance reduces to checking whether multiple predecessors attain the exact same maximum."
    ],
    rubric: [
      { criterion: "Topological sorting formulation", weight: 30, description: "Correct DAG order proof." },
      { criterion: "Recurrence relation & edge cases", weight: 40, description: "Base cases at sinks and non-trivial transitions." },
      { criterion: "Complexity analysis & invariant proof", weight: 30, description: "Proof of linear time O(|V| + |E|)." }
    ],
    expectedAnswer: "O(|V| + |E|) DP formulation on reverse topological order.",
    source: "GATE CS 2023 / Cormen Leiserson Rivest Stein",
    tags: ["Algorithms", "DAG", "Dynamic Programming", "GATE"],
    createdAt: "2026-11-23T18:00:00Z",
    trendingScore: 84
  }
];

export const SEED_SUBMISSIONS: Submission[] = [
  {
    id: "sub_01",
    questionId: "q_jee_math_01",
    questionTitle: "Non-trivial Definite Integral with Parameter Symmetry",
    subject: "Mathematics",
    topic: "Definite Integration",
    examCategory: "JEE Advanced",
    difficulty: "Hard",
    userId: "usr_rahul",
    user: {
      name: "Rahul Sharma",
      username: "rahul_s",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      overallRating: 1840
    },
    solutionType: "typed",
    typedContent: `Let the integral be:
I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2 x}{1 + \\sin x \\cos x} dx  --- (1)

By King's Property:
\\int_a^b f(x) dx = \\int_a^b f(a+b-x) dx
Here, a+b-x = \\frac{\\pi}{2} - x.
\\sin(\\frac{\\pi}{2}-x) = \\cos x, and \\cos(\\frac{\\pi}{2}-x) = \\sin x.

So,
I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\cos^2 x}{1 + \\cos x \\sin x} dx --- (2)

Adding (1) and (2):
2I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2 x + \\cos^2 x}{1 + \\sin x \\cos x} dx
2I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{1}{1 + \\sin x \\cos x} dx

Divide numerator and denominator by \\cos^2 x:
2I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sec^2 x}{\\sec^2 x + \\tan x} dx
2I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sec^2 x}{1 + \\tan^2 x + \\tan x} dx

Substitute t = \\tan x  =>  dt = \\sec^2 x dx.
When x = 0, t = 0.
When x -> pi/2, t -> \\infty.

2I = \\int_{0}^{\\infty} \\frac{dt}{t^2 + t + 1}
2I = \\int_{0}^{\\infty} \\frac{dt}{(t + 1/2)^2 + (\\sqrt{3}/2)^2}

Evaluating:
2I = \\left[ \\frac{1}{\\sqrt{3}/2} \\tan^{-1}\\left(\\frac{t + 1/2}{\\sqrt{3}/2}\\right) \\right]_0^\\infty
2I = \\frac{2}{\\sqrt{3}} \\left( \\frac{\\pi}{2} - \\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) \\right)
2I = \\frac{2}{\\sqrt{3}} \\left( \\frac{\\pi}{2} - \\frac{\\pi}{6} \\right) = \\frac{2}{\\sqrt{3}} \\left( \\frac{\\pi}{3} \\right) = \\frac{2\\pi}{3\\sqrt{3}}

Therefore:
I = \\frac{\\pi}{3\\sqrt{3}}`,
    timeTakenSeconds: 252,
    ocrResult: {
      rawText: "I = int_0^(pi/2) sin^2(x)/(1+sin(x)cos(x)) dx ... I = pi / (3 sqrt(3))",
      confidence: 0.98,
      detectedFormulas: [
        "I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2 x}{1 + \\sin x \\cos x} dx",
        "2I = \\int_{0}^{\\infty} \\frac{dt}{t^2 + t + 1}",
        "I = \\frac{\\pi}{3\\sqrt{3}}"
      ],
      pageCount: 1,
      detectedSteps: [
        "King's Property Application",
        "Summation 2I = int 1/(1+sinx cosx)",
        "Dividing by cos^2 x & substitution t = tan x",
        "Completing square (t + 1/2)^2 + (sqrt(3)/2)^2",
        "Limits evaluation at infinity and zero"
      ],
      processingTimeMs: 420
    },
    aiEvaluation: {
      status: "verified",
      overallScore: 98,
      accuracyScore: 100,
      reasoningScore: 96,
      completenessScore: 98,
      clarityScore: 96,
      methodEfficiencyScore: 100,
      finalAnswerCorrect: true,
      steps: [
        {
          stepNumber: 1,
          title: "King's property symmetry pairing",
          status: "correct",
          deductionPoints: 0,
          comment: "Flawlessly mapped sin(pi/2 - x) = cos(x) and set up the addition.",
          studentWorking: "I + I = int (sin^2 x + cos^2 x)/(1 + sin x cos x) dx",
          correctWorking: "Matches canonical JEE Advanced rubric."
        },
        {
          stepNumber: 2,
          title: "Algebraic reduction & t = tan(x) substitution",
          status: "correct",
          deductionPoints: 0,
          comment: "Smart division by cos^2 x converting denominator into standard t^2 + t + 1 form.",
          studentWorking: "2I = int_0^inf dt/(t^2 + t + 1)",
          correctWorking: "Exact transform with correct boundary conditions."
        },
        {
          stepNumber: 3,
          title: "Definite limit evaluation & inverse tan subtraction",
          status: "correct",
          deductionPoints: 0,
          comment: "Carefully computed tan^-1(1/sqrt(3)) = pi/6 without sign error.",
          studentWorking: "2I = (2/sqrt(3)) * (pi/2 - pi/6) = 2pi/(3*sqrt(3)) => I = pi/(3*sqrt(3))",
          correctWorking: "Exact closed form."
        }
      ],
      strengths: [
        "Extremely clean step-by-step logic",
        "Rigorous verification of upper integration limit under substitution",
        "High computational efficiency (completed in 4 minutes 12 seconds)"
      ],
      weaknesses: [
        "Could explicitly state that sin x cos x != -1 in [0, pi/2] to prove integrand continuity"
      ],
      alternativeApproach: "You can also use the Weierstrass half-angle substitution t = tan(x/2), though dividing by cos^2(x) as you did is substantially faster and less prone to quadratic expansion errors.",
      suggestedResources: [
        { title: "IIT JEE Advanced Calculus Master Collection", source: "JEE Advanced Archives", url: "https://thinkoff.edu/resources/calc-kings-rule" },
        { title: "Standard Definite Integrals & Invariants", source: "NCERT Class 12 Exemplar" }
      ],
      evaluatedAt: "2026-11-22T17:15:00Z",
      modelConfidence: 0.99
    },
    ratingDelta: 25,
    newRating: 1895,
    submittedAt: "2026-11-22T17:10:00Z",
    isPublic: true,
    upvotesCount: 34
  }
];

export const SEED_CONTESTS: Contest[] = [
  {
    id: "contest_jee_48",
    title: "Think-Off National JEE Advanced Sprint #48",
    description: "Timed 60-minute competitive test covering high-yield Calculus, Electromagnetism, and Stereochemistry. Rated for all students in JEE category.",
    examCategory: "JEE Advanced",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    startTime: "2026-11-25T14:30:00Z",
    endTime: "2026-11-25T15:30:00Z",
    durationMinutes: 60,
    questionsCount: 15,
    questions: ["q_jee_math_01", "q_phy_rot_02"],
    participantsCount: 3420,
    difficulty: "Hard",
    prizeOrBadge: "Top 10 receive National Grandmaster Badge + Think-Off Fellowship",
    status: "upcoming"
  },
  {
    id: "contest_neet_duel",
    title: "NEET All-India Rapid Speed Duel (Bio + Chem)",
    description: "45 questions in 45 minutes. Tests rapid recall, osmotic gradient mapping, and biochemical equilibria.",
    examCategory: "NEET",
    subjects: ["Biology", "Chemistry"],
    startTime: "2026-11-24T18:00:00Z",
    endTime: "2026-11-24T18:45:00Z",
    durationMinutes: 45,
    questionsCount: 45,
    questions: ["q_neet_bio_04"],
    participantsCount: 5210,
    difficulty: "Medium",
    prizeOrBadge: "All-India Rank Certificate & Precision Badge",
    status: "live",
    leaderboardTop: [
      { rank: 1, username: "ananya_ai", score: 180, timeTaken: "28:12" },
      { rank: 2, username: "rohit_neet", score: 176, timeTaken: "31:40" },
      { rank: 3, username: "kavita_m", score: 172, timeTaken: "33:15" }
    ]
  },
  {
    id: "contest_upsc_mains",
    title: "UPSC Mains Ethics & Case Analysis Challenge #12",
    description: "Submit 2 full-length ethical dilemmas with administrative action roadmaps. Evaluated on constitutional ethics & integrity rubric.",
    examCategory: "UPSC",
    subjects: ["Ethics & Essay", "General Studies"],
    startTime: "2026-11-20T10:00:00Z",
    endTime: "2026-11-20T13:00:00Z",
    durationMinutes: 180,
    questionsCount: 2,
    questions: ["q_upsc_polity_03"],
    participantsCount: 1480,
    difficulty: "Hard",
    prizeOrBadge: "Featured Academic Spotlight & Detailed Mentor Rubric",
    status: "ended",
    leaderboardTop: [
      { rank: 1, username: "arjun_v", score: 188, timeTaken: "155:00" },
      { rank: 2, username: "tanvi_ias", score: 182, timeTaken: "168:00" },
      { rank: 3, username: "vikram_c", score: 179, timeTaken: "172:00" }
    ]
  }
];

export const SEED_LEADERBOARDS: LeaderboardEntry[] = [
  {
    rank: 1,
    user: {
      id: "usr_priya",
      name: "Priya Nair",
      username: "priya_nair",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
      institution: "National Public School, Bangalore",
      state: "Karnataka"
    },
    overallRating: 2280,
    subjectRating: 2280,
    solvedCount: 142,
    accuracyRate: 95.1,
    ratingChange7d: 45,
    tier: "Grandmaster"
  },
  {
    rank: 2,
    user: {
      id: "usr_dev_k",
      name: "Devendra Kulkarni",
      username: "dev_k",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      institution: "IIT Bombay Prep Club",
      state: "Maharashtra"
    },
    overallRating: 2195,
    subjectRating: 2210,
    solvedCount: 128,
    accuracyRate: 92.4,
    ratingChange7d: 30,
    tier: "Master"
  },
  {
    rank: 3,
    user: {
      id: "usr_ananya",
      name: "Ananya Iyer",
      username: "ananya_ai",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      institution: "Sri Chaitanya, Chennai",
      state: "Tamil Nadu"
    },
    overallRating: 2110,
    subjectRating: 2110,
    solvedCount: 110,
    accuracyRate: 89.1,
    ratingChange7d: 22,
    tier: "Candidate Master"
  },
  {
    rank: 4,
    user: {
      id: "usr_arjun",
      name: "Arjun Verma",
      username: "arjun_v",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      institution: "St. Stephen's College",
      state: "Delhi"
    },
    overallRating: 2090,
    subjectRating: 2090,
    solvedCount: 94,
    accuracyRate: 87.2,
    ratingChange7d: 38,
    tier: "Candidate Master"
  },
  {
    rank: 5,
    user: {
      id: "usr_rahul",
      name: "Rahul Sharma",
      username: "rahul_s",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      institution: "Allen Career Institute, Kota",
      state: "Rajasthan"
    },
    overallRating: 1895,
    subjectRating: 1895,
    solvedCount: 68,
    accuracyRate: 85.3,
    ratingChange7d: 25,
    tier: "Expert"
  }
];

export const SEED_FRIEND_ACTIVITIES: FriendActivity[] = [
  {
    id: "act_1",
    userId: "usr_priya",
    username: "priya_nair",
    userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
    type: "solved_question",
    title: "Solved a Hard Olympiad Problem",
    description: "Completed 'Optimal Substructure in Dynamic Graph Reachability' in 04:10 with 96% AI confidence.",
    questionId: "q_gate_cs_05",
    ratingChange: 32,
    timestamp: "10 minutes ago"
  },
  {
    id: "act_2",
    userId: "usr_arjun",
    username: "arjun_v",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    type: "rating_up",
    title: "Rating Milestone Achieved",
    description: "Improved UPSC General Studies rating to 2090 (+38 points this week).",
    ratingChange: 38,
    timestamp: "2 hours ago"
  },
  {
    id: "act_3",
    userId: "usr_ananya",
    username: "ananya_ai",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
    type: "contest_top",
    title: "Ranked #1 in NEET Rapid Duel",
    description: "Scored 180/180 in 28 minutes during the live All-India Speed Duel.",
    timestamp: "4 hours ago"
  },
  {
    id: "act_4",
    userId: "usr_rahul",
    username: "rahul_s",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    type: "streak_milestone",
    title: "14-Day Problem Solving Streak 🔥",
    description: "Consistently submitted verified solutions every day for 2 straight weeks.",
    timestamp: "Yesterday"
  }
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif_1",
    userId: "usr_rahul",
    title: "Submission Evaluated: +25 Rating Points",
    message: "Your solution for 'Non-trivial Definite Integral with Parameter Symmetry' was evaluated with 98% accuracy. Mathematics rating rose to 1895.",
    type: "submission_evaluated",
    link: "/submissions/sub_01",
    isRead: false,
    createdAt: "15 minutes ago"
  },
  {
    id: "notif_2",
    userId: "usr_rahul",
    title: "1v1 Academic Challenge from @priya_nair",
    message: "Priya challenged you to solve 'Rolling Without Slipping on a Variable Concave Profile' in under 8 minutes.",
    type: "challenge_received",
    link: "/questions/q_phy_rot_02",
    isRead: false,
    createdAt: "1 hour ago"
  },
  {
    id: "notif_3",
    userId: "usr_rahul",
    title: "Live Contest Starting in 30 Minutes",
    message: "NEET All-India Rapid Speed Duel is now live. Enter the arena to compete for National percentiles.",
    type: "contest_live",
    link: "/contests",
    isRead: true,
    createdAt: "3 hours ago"
  }
];
