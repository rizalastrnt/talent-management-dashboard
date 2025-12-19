export type QuestionType = 'multiple-choice' | 'free-text';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface AssessmentQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options?: QuestionOption[]; // For multiple choice
  required: boolean;
  order: number;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: AssessmentQuestion[];
  createdAt: string;
  updatedAt: string;
}

export interface Answer {
  questionId: string;
  answer: string | string[]; // string for free-text, string[] for multiple choice
}

export interface AssessmentResponse {
  id: string;
  assessmentId: string;
  candidateId: string;
  answers: Answer[];
  submittedAt?: string;
  completed: boolean;
}

export type ReadinessStatus = 'Ready' | 'Ready in 12 Months' | 'Not Ready';

export interface AIScore {
  competency: number; // 1-5
  coachingSuitability: number; // 1-5
  confidence: number; // 0-100
}

export interface AITransparency {
  rationale: string;
  keyHighlights: string[];
  strengths: string[];
  growthAreas: string[];
  scoringRubric: string;
  responsePatterns: string[];
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  department?: string;
  position?: string;
  readinessStatus: ReadinessStatus;
  aiScore: AIScore;
  aiRecommendation: string;
  transparency?: AITransparency;
  assessmentResponseId?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'talent';
}

