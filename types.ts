export interface Word {
  id: string;
  korean: string;
  meaning: string; // Polish translation
  exampleKorean: string;
  exampleMeaning?: string; 
  category: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  meaning: string;
  form: string;
  examples: string[];
  explanation: string;
  chapter?: number; // Added to track book progress
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type QuestionFormat = 'standard' | 'scramble';

export interface QuizQuestion {
  id: string;
  chapter: number; // Added to organize by book chapter
  type: 'grammar' | 'vocabulary' | 'sentence';
  format: QuestionFormat;
  question: string;
  options: string[]; // Choices for standard, Word chunks for scramble
  correctAnswer: string; // Correct Option for standard, Full correct sentence for scramble
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  chapter: number;
  title: string;
  korean: string;
  polish: string;
}