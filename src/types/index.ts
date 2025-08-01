export interface Student {
  id: string;
  nis: string;
  name: string;
  class: string;
  email: string;
  hasVoted: boolean;
  votedAt?: Date;
}

export interface Candidate {
  id: string;
  name: string;
  class: string;
  photo: string;
  vision: string;
  mission: string[];
  campaign_video?: string;
  campaign_poster?: string;
  votes: number;
}

export interface Admin {
  id: string;
  username: string;
  email: string;
}

export interface VotingSettings {
  isActive: boolean;
  startDate: Date;
  endDate: Date;
  totalStudents: number;
  studentsVoted: number;
}

export interface Vote {
  id: string;
  studentId: string;
  candidateId: string;
  timestamp: Date;
}