export type Role = 'student' | 'mentor' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'pending' | 'active';
  specialization?: string; // For mentors or student interest
}

export interface Query {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  description: string;
  status: 'pending' | 'solved_ai' | 'solved_mentor';
  aiResponse?: string;
  mentorResponse?: string;
  mentorName?: string;
  createdAt: string;
}

export interface Assignment {
  id: string;
  mentorId: string;
  studentId: string; // or 'all'
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
}

export interface DashboardStats {
  totalQueries: number;
  solvedQueries: number;
  activeAssignments: number;
  hoursMentored?: number;
}