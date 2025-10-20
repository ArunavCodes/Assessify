
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export type AppState = 'setup' | 'loading' | 'inProgress' | 'results';
