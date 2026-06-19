export enum UserRole {
  STUDENT = "STUDENT",
  ADMIN = "ADMIN",
  COMPANY_REP = "COMPANY_REP"
}

export enum ApplicationStatus {
  APPLIED = "APPLIED",
  SCREENING = "SCREENING",
  CODING_TEST = "CODING_TEST",
  INTERVIEW = "INTERVIEW",
  OFFERED = "OFFERED",
  REJECTED = "REJECTED"
}

export enum ProblemDifficulty {
  EASY = "EASY",
  MEDIUM = "MEDIUM",
  HARD = "HARD"
}

export interface StudentStats {
  xp: number;
  level: number;
  currentStreak: number;
  highestStreak: number;
  rank: string;
  branch: string;
  gpa: number;
  xpHistory?: { date: string; xp: number }[];
  problemsSolved?: number;
  atsScore?: number;
  mockInterviewsCompleted?: number;
  aptitudeScore?: number;
  jobApplicationsSent?: number;
}

export interface Recommendation {
  id: string;
  section: string;
  issue: string;
  fix: string;
}

export interface ResumeResult {
  atsMatchScore: number;
  missingKeywords: string[];
  skillGapAnalysis: string[];
  improvementRecommendations: Recommendation[];
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: ProblemDifficulty;
  timeLimit?: string;
  memoryLimit?: string;
  category: string;
  companyTags?: string[];
  description: string;
  inputFormat?: string;
  outputFormat?: string;
  sampleInput: string;
  sampleOutput: string;
  initialCode: string;
  testCases?: { input: string; output: string }[];
  constraints?: string[];
}

export interface CodingSubmission {
  id: string;
  problemId: string;
  code: string;
  language: string;
  status: "ACCEPTED" | "WRONG ANSWER" | "COMPILE ERROR" | "TIME_LIMIT_EXCEEDED" | "RUNNING";
  xpGained: number;
  submittedAt: string;
}

export interface JobDrive {
  id: string;
  companyName: string;
  logo: string;
  roleName: string;
  minGPA: number;
  allowedBranches: string[];
  eligibilityDescription: string;
  location: string;
  packageLPA: number;
  deadline: string;
  status: ApplicationStatus | "NOT_APPLIED";
}

export interface MockInterviewSession {
  id: string;
  question: string;
  studentTranscript: string;
  overallScore: number;
  communicationRating: number;
  conceptualAccuracy: number;
  constructiveFeedback: string;
  idealModelAnswer: string;
  telemetry: {
    eyeContactScore: number;
    speakingSpeedWpm: number;
    confidenceScore: number;
  };
  createdAt: string;
}

export interface AptitudeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}
