export interface ResumeEducation {
  institution: string;
  degree: string;
  duration: string;
  performance: string;
}

export interface ResumeSkills {
  languages: string[];
  databasesAndOS: string[];
  machineLearning: string[];
  frameworksAndLibraries: string[];
  concepts: string[];
  softSkills: string[];
}

export interface ResumeProject {
  name: string;
  tech: string[];
  description: string;
}

export interface ResumeContextType {
  name: string;
  title: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  education: ResumeEducation[];
  skills: ResumeSkills;
  projects: ResumeProject[];
  certifications: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ProctorLog {
  time: string;
  status: string;
  severity: "low" | "medium" | "high";
  message: string;
}
