export interface Chapter {
  id: string;
  title: string;
  pdfData?: string; // Base64 string of the PDF
  fileName?: string;
}

export interface Subject {
  id: string;
  name: string;
  chapters: Chapter[];
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
}

export type ViewMode = 'user' | 'admin';

export interface ChatSession {
  subjectId: string;
  chapterId: string;
  messages: Message[];
}