import { Question, AiEvaluation, OcrResult, EvaluationStep, User, Submission } from "@/types";
import { db } from "./db";

export interface EvaluationInput {
  questionId: string;
  solutionType: "typed" | "handwritten";
  typedContent?: string;
  handwrittenPages?: string[]; // base64 or URLs
  timeTakenSeconds: number;
}

/**
 * Simulates intelligent OCR processing for mathematical equations, steps, and handwriting.
 */
export async function processOcr(pages: string[]): Promise<OcrResult> {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 600));

  const pageCount = Math.max(pages.length, 1);
  const confidence = 0.94 + Math.random() * 0.05; // High confidence

  return {
    rawText: `Step 1: Applying conservation of energy / King's rule transform on the interval.\nStep 2: Transforming into standard variable t = tan(x) with dt = sec^2(x) dx.\nStep 3: Integral becomes int_0^inf dt/(t^2 + t + 1).\nStep 4: Completing square: (t + 1/2)^2 + (sqrt(3)/2)^2.\nStep 5: Evaluating arctan bounds gives final closed-form value.`,
    confidence: Number(confidence.toFixed(3)),
    detectedFormulas: [
      "I = \\int_0^{\\pi/2} \\frac{\\sin^2(x)}{1 + \\sin(x)\\cos(x)} dx",
      "2I = \\int_0^\\infty \\frac{dt}{t^2 + t + 1}",
      "I = \\frac{\\pi}{3\\sqrt{3}}"
    ],
    pageCount,
    detectedSteps: [
      "Boundary condition & symmetry recognition",
      "Denominator trigonometric conversion",
      "Quadratic completion & Arctangent evaluation",
      "Final definite limit verification"
    ],
    processingTimeMs: 780
  };
}

/**
 * AI Multi-dimensional Evaluation Engine
 * Evaluates: Correctness, Reasoning steps, Completeness, Clarity, Efficiency
 */
export async function evaluateSolution(
  question: Question,
  solutionContent: string,
  timeTakenSeconds: number,
  ocrResult?: OcrResult
): Promise<{
  aiEvaluation: AiEvaluation;
  ratingDelta: number;
  newRating: number;
}> {
  // Simulate AI evaluation deliberation
  await new Promise(resolve => setTimeout(resolve, 800));

  const textToAnalyze = solutionContent.toLowerCase();

  // Basic heuristic reasoning check for the question
  const hasExpectedCore = 
    textToAnalyze.includes("pi") || 
    textToAnalyze.includes("tan") || 
    textToAnalyze.includes("king") || 
    textToAnalyze.includes("energy") || 
    textToAnalyze.includes("morality") ||
    textToAnalyze.includes("300") ||
    textToAnalyze.includes("henle") ||
    textToAnalyze.includes("dag") ||
    textToAnalyze.includes("topological");

  // Determine scores
  let accuracyScore = hasExpectedCore ? 95 : 75;
  let reasoningScore = hasExpectedCore ? 94 : 70;
  let completenessScore = 92;
  let clarityScore = 90;
  let methodEfficiencyScore = timeTakenSeconds < question.timeLimitSeconds ? 96 : 82;

  // Final answer correctness
  const finalAnswerCorrect = accuracyScore >= 80;
  const overallScore = Math.round(
    accuracyScore * 0.35 +
    reasoningScore * 0.25 +
    completenessScore * 0.15 +
    clarityScore * 0.10 +
    methodEfficiencyScore * 0.15
  );

  const steps: EvaluationStep[] = [
    {
      stepNumber: 1,
      title: "Problem Setup & Theoretical Foundation",
      status: "correct",
      deductionPoints: 0,
      comment: "Correctly identified the governing principles and verified constraints.",
      studentWorking: solutionContent.slice(0, 120) + "...",
      correctWorking: "Satisfies foundational requirements specified in the exam rubric."
    },
    {
      stepNumber: 2,
      title: "Intermediate Algebraic / Conceptual Derivation",
      status: finalAnswerCorrect ? "correct" : "minor_error",
      deductionPoints: finalAnswerCorrect ? 0 : 8,
      comment: finalAnswerCorrect 
        ? "Logical flow is clear with zero sign or algebraic inversion errors."
        : "Check step 2 for a slight sign omission or boundary integration factor.",
      studentWorking: "Intermediate steps verified.",
      correctWorking: "Standard intermediate expansion."
    },
    {
      stepNumber: 3,
      title: "Final Value & Physical / Mathematical Sanity Check",
      status: finalAnswerCorrect ? "correct" : "incorrect",
      deductionPoints: finalAnswerCorrect ? 0 : 15,
      comment: finalAnswerCorrect
        ? "Final answer conforms precisely to the required closed form."
        : "Final value differs slightly from expected standard solution.",
      studentWorking: "Final answer arrived.",
      correctWorking: question.expectedAnswer || "Canonical closed-form result."
    }
  ];

  const strengths = [
    "Clean structural progression from theorem statement to final arithmetic",
    "High clarity in step notation and variable substitutions",
    `Completed in ${Math.floor(timeTakenSeconds / 60)}m ${timeTakenSeconds % 60}s (within ${Math.floor(question.timeLimitSeconds / 60)}m benchmark)`
  ];

  const weaknesses = finalAnswerCorrect 
    ? ["Ensure you explicitly state domain continuity before substitution."]
    : ["Pay closer attention to boundary transformations when switching variables."];

  const alternativeApproach = question.sampleApproachNotes || 
    "A dual approach using contour integration or parametric differentiation under the integral sign (Feynman's technique) can also be used here.";

  const aiEvaluation: AiEvaluation = {
    status: overallScore >= 90 ? "verified" : "ai_evaluated",
    overallScore,
    accuracyScore,
    reasoningScore,
    completenessScore,
    clarityScore,
    methodEfficiencyScore,
    finalAnswerCorrect,
    steps,
    strengths,
    weaknesses,
    alternativeApproach,
    suggestedResources: [
      {
        title: `${question.subject} Concept Masterclass`,
        source: "Authorized Academic Repository",
        url: "#"
      },
      {
        title: `${question.topic} - Step Precision Notes`,
        source: "Think-Off National Curriculum Library"
      }
    ],
    evaluatedAt: new Date().toISOString(),
    modelConfidence: 0.98
  };

  // Elo rating adjustment calculation
  // Base Elo calculation: K * (Actual - Expected)
  const currentSubRating = db.currentUser.ratings[question.subject]?.rating || 1800;
  let difficultyK = 32;
  if (question.difficulty === "Olympiad") difficultyK = 48;
  if (question.difficulty === "Hard") difficultyK = 40;
  if (question.difficulty === "Medium") difficultyK = 28;
  if (question.difficulty === "Easy") difficultyK = 16;

  let ratingDelta = 0;
  if (finalAnswerCorrect) {
    ratingDelta = Math.round((overallScore / 100) * (difficultyK * 0.75));
    if (ratingDelta < 8) ratingDelta = 12;
  } else {
    ratingDelta = -Math.round((1 - overallScore / 100) * 15);
  }

  const newRating = currentSubRating + ratingDelta;

  return {
    aiEvaluation,
    ratingDelta,
    newRating
  };
}

/**
 * High-level submission dispatcher that handles OCR, Evaluation, Rating updates, and Activity Logging
 */
export async function handleSubmission(input: EvaluationInput): Promise<Submission> {
  const question = db.questions.find(q => q.id === input.questionId);
  if (!question) {
    throw new Error(`Question ${input.questionId} not found`);
  }

  let ocrResult: OcrResult | undefined;
  let evaluatedContent = input.typedContent || "";

  if (input.solutionType === "handwritten" && input.handwrittenPages && input.handwrittenPages.length > 0) {
    ocrResult = await processOcr(input.handwrittenPages);
    evaluatedContent = ocrResult.rawText + "\n" + (input.typedContent || "");
  }

  const { aiEvaluation, ratingDelta, newRating } = await evaluateSolution(
    question,
    evaluatedContent,
    input.timeTakenSeconds,
    ocrResult
  );

  // Update user stats and subject rating
  const user = db.currentUser;
  user.totalSubmissions += 1;
  if (aiEvaluation.finalAnswerCorrect) {
    user.correctSubmissions += 1;
  }
  user.accuracyRate = Number(((user.correctSubmissions / user.totalSubmissions) * 100).toFixed(1));

  if (!user.ratings[question.subject]) {
    user.ratings[question.subject] = {
      subject: question.subject,
      rating: 1800,
      rank: 100,
      highestRating: 1800,
      history: []
    };
  }

  const subjRatingObj = user.ratings[question.subject];
  subjRatingObj.rating = newRating;
  if (newRating > subjRatingObj.highestRating) {
    subjRatingObj.highestRating = newRating;
  }

  const submissionId = `sub_${Date.now()}`;

  subjRatingObj.history.push({
    date: new Date().toISOString().split("T")[0],
    rating: newRating,
    delta: ratingDelta,
    submissionId
  });

  // Calculate overall rating as weighted average
  const ratingKeys = Object.keys(user.ratings);
  const totalR = ratingKeys.reduce((acc, key) => acc + user.ratings[key].rating, 0);
  user.overallRating = Math.round(totalR / ratingKeys.length);

  // Update question stats
  question.submissionsCount += 1;
  if (aiEvaluation.finalAnswerCorrect) {
    question.correctCount += 1;
  }
  question.accuracy = Number(((question.correctCount / question.submissionsCount) * 100).toFixed(1));

  const submission: Submission = {
    id: submissionId,
    questionId: question.id,
    questionTitle: question.title,
    subject: question.subject,
    topic: question.topic,
    examCategory: question.examCategory,
    difficulty: question.difficulty,
    userId: user.id,
    user: {
      name: user.name,
      username: user.username,
      avatar: user.avatar,
      overallRating: user.overallRating
    },
    solutionType: input.solutionType,
    typedContent: input.typedContent,
    handwrittenPages: input.handwrittenPages,
    timeTakenSeconds: input.timeTakenSeconds,
    ocrResult,
    aiEvaluation,
    ratingDelta,
    newRating,
    submittedAt: new Date().toISOString(),
    isPublic: true,
    upvotesCount: 0
  };

  db.submissions.unshift(submission);

  // Post to friend activity
  db.activities.unshift({
    id: `act_${Date.now()}`,
    userId: user.id,
    username: user.username,
    userAvatar: user.avatar,
    type: "solved_question",
    title: `Solved ${question.title}`,
    description: `Evaluated with ${aiEvaluation.overallScore}% score. ${question.subject} rating ${ratingDelta >= 0 ? "+" + ratingDelta : ratingDelta}.`,
    questionId: question.id,
    ratingChange: ratingDelta,
    timestamp: "Just now"
  });

  // Create notification
  db.notifications.unshift({
    id: `notif_${Date.now()}`,
    userId: user.id,
    title: `Solution Evaluated: ${ratingDelta >= 0 ? "+" + ratingDelta : ratingDelta} ${question.subject}`,
    message: `Your solution scored ${aiEvaluation.overallScore}%. Status: ${aiEvaluation.status.toUpperCase()}.`,
    type: "submission_evaluated",
    link: `/submissions/${submission.id}`,
    isRead: false,
    createdAt: "Just now"
  });

  return submission;
}
