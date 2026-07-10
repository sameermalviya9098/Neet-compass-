export enum UserRole {
  STUDENT = "Student",
  TEACHER = "Teacher",
  MENTOR = "Mentor",
  ADMIN = "Admin"
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  state: string;
  category: string; // GEN, OBC, SC, ST, EWS, etc.
  targetYear: number;
  targetScore: number;
  streak: number;
  lastStudyDate: string | null;
  totalStudyMinutes: number;
  joinedAt: string;
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
}

export enum Subject {
  BIOLOGY = "Biology",
  CHEMISTRY = "Chemistry",
  PHYSICS = "Physics"
}

export enum ExamType {
  NEET = "NEET",
  AIIMS = "AIIMS",
  STATE_PMT = "State PMT",
  JEE_MAIN = "JEE Main"
}

export interface Question {
  id: string;
  examType: ExamType;
  subject: Subject;
  chapter: string;
  topic: string;
  year: number;
  difficulty: "Easy" | "Medium" | "Hard";
  text: string;
  options: string[];
  correctOptionIndex: number; // 0 to 3
  explanation: string;
  bookMapping?: {
    bookName: string;
    chapter: string;
    concept: string;
    pageReference?: string;
  };
}

export interface MockTest {
  id: string;
  title: string;
  description: string;
  subject?: Subject;
  durationMinutes: number;
  totalQuestions: number;
  questions: Question[];
}

export interface TestAttempt {
  id: string;
  userId: string;
  testId: string;
  testTitle: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  unattempted: number;
  timeTakenSeconds: number;
  completedAt: string;
  answers: { [questionId: string]: number }; // questionId -> selectedIndex (-1 for skipped)
}

export interface College {
  id: string;
  name: string;
  state: string;
  city: string;
  type: "Government" | "Private" | "Deemed";
  totalSeats: number;
  established: number;
  feePerAnnum: number;
  hostelAvailable: boolean;
  rating: number; // out of 5
  description: string;
}

export interface Cutoff {
  id: string;
  collegeId: string;
  collegeName: string;
  state: string;
  year: number;
  quota: "All India Quota" | "State Quota";
  category: string; // GEN, OBC, SC, ST, EWS
  seatType: "Government" | "Private" | "Management";
  round: number; // 1, 2, 3, Mop-up, Stray
  openingRank: number;
  closingRank: number;
  openingScore: number;
  closingScore: number;
}

export interface Mnemonic {
  id: string;
  subject: Subject;
  chapter: string;
  title: string;
  phrase: string;
  meaning: string;
  trick: string;
}

export interface Flashcard {
  id: string;
  subject: Subject;
  chapter: string;
  question: string;
  answer: string;
  explanation?: string;
  mastered?: boolean;
}

export interface StudyGoal {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  targetMinutes: number;
  actualMinutes: number;
  completed: boolean;
}

export interface BookResource {
  id: string;
  title: string;
  author: string;
  subject: Subject;
  chapter: string;
  sequenceOrder: number;
  difficulty: "Essential" | "Recommended" | "Advanced";
  priority: "High" | "Medium" | "Low";
  description: string;
}

export interface CounsellingGuide {
  id: string;
  type: "MCC" | "State";
  stateName?: string;
  title: string;
  stepNumber: number;
  description: string;
  checklist: string[];
}
