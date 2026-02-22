export interface Recruiter {
  name: string;
  email: string;
  password: string;
}

export interface MCQOption {
  text: string;
}

export interface MCQuestion {
  question: string;
  options: MCQOption[];
  correctIndex: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  questions: MCQuestion[];
  recruiterEmail: string;
  createdAt: string;
}

export interface Candidate {
  name: string;
  email: string;
  jobId: string;
  answers: number[];
  status: "shortlisted" | "knocked_out";
  submittedAt: string;
}
