export interface User {
  userId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  // Included in state for mock database verification (must match password checking requirements)
  password: string;
}

export interface Question {
  questionId: string;
  userId: string;
  username: string; // denormalized for easy lookup as required
  title: string;
  description: string;
  createdAt: string; // ISO string representing creation date
  answersCount: number;
}

export interface Answer {
  answerId: string;
  questionId: string;
  userId: string;
  username: string; // display who answered
  answerText: string;
  createdAt: string;
}
