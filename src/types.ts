export interface Question {
  id: number | string;
  text: string;
  options: string[];
  correctAnswer: number;
  correctAnswers?: number[];
}

export interface TestCategory {
  id: string;
  title: string;
  level: string;
  questions: Question[];
}

export interface TestResult {
  id: string;
  testId?: string; // Optional for backward compatibility with old results
  testTitle?: string;
  date: string; // ISO string
  duration: number; // in seconds, 0 if no limit
  timeSpent: number; // in seconds
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  score: number;
  answers: {
    questionId: number | string;
    selectedAnswerIndex: number | null;
    isCorrect: boolean;
  }[];
}
