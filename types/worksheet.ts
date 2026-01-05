export type Question = {
  question: string;
};

export type Worksheet = {
  id: number;
  user_id: string;
  subject: string;
  topic: string;
  questions: Question[];
  completed: boolean;
  created_at: string;
};
