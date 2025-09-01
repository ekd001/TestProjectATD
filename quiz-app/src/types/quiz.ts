export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
}

export interface Answer {
  question: string;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
}

export interface Stats {
  totalQuizzes: number;
  bestScore: number;
}