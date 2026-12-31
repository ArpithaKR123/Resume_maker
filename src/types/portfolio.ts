export type PageRoute =
  | 'home'
  | 'resume'
  | 'biodata'
  | 'contact'
  | 'login'
  | 'register'
  | 'frames';

export type SkillCategory = 'all' | 'frontend' | 'programming' | 'database';

export interface EducationEntry {
  id: string;
  qualification: string;
  shortQualification: string;
  institution: string;
  boardDetail: string;
  year: string;
  yearBioData: string;
  scoreLabel: string;
  score: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
  category: Exclude<SkillCategory, 'all'>;
  barTone: 'primary' | 'secondary';
}

export interface ProgrammingLanguage {
  name: string;
  level: number;
}

export interface ProjectItem {
  id: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  detailedDescription: string;
  stack: string;
  highlights: string[];
}

export interface InternshipEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface PortfolioData {
  fullName: string;
  displayName: string;
  initials: string;
  tagline: string;
  degreeLine: string;
  bioIntro: string;
  careerObjective: string;
  email: string;
  phone: string;
  location: string;
  shortLocation: string;
  linkedin: string;
  github: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  fatherName: string;
  motherName: string;
  languagesKnown: string;
  permanentAddress: string;
  hobbiesNarrative: string;
  declarationPlace: string;
  declarationDate: string;
  declarationText: string;
  portraitUrl: string;
  loginBackdropUrl: string;
  registerBackdropUrl: string;
  education: EducationEntry[];
  internships?: InternshipEntry[];
  skills: SkillItem[];
  resumeTechSkills: string[];
  programmingLanguages: ProgrammingLanguage[];
  softSkills: string[];
  projects: ProjectItem[];
  certifications: string[];
  achievements: string[];
  hobbiesTags: string[];
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface StoredUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  dob: string;
  gender: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface ActiveSession {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  remember: boolean;
}
