export interface ReadinessScore {
  aptitude: number;
  coding: number;
  interviews: number;
  fundamentals: number;
  resume: number;
}

export interface Question {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Unsolved' | 'Attempted' | 'Solved';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  type: string;
  status: 'Saved' | 'Applied' | 'Test' | 'Interview' | 'Offer' | 'Rejected';
  date: string;
}

export interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  upvotes: number;
  replies: number;
  tags: string[];
}
