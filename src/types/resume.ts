export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  address: string
  linkedin: string
  github: string
  portfolio: string
  summary: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
  description: string
}

export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  description: string
  achievements: string[]
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  startDate: string
  endDate: string
  githubUrl?: string
  liveUrl?: string
  highlights: string[]
}

export interface Skill {
  id: string
  category: string
  skills: string[]
}

export interface Achievement {
  id: string
  title: string
  date: string
  description: string
  issuer?: string
}

export interface AdditionalInfo {
  certifications: Achievement[]
  languages: { language: string; proficiency: string }[]
  hobbies: string[]
  volunteer: Experience[]
}

export interface ResumeData {
  personalInfo: PersonalInfo
  education: Education[]
  experience: Experience[]
  projects: Project[]
  skills: Skill[]
  achievements: Achievement[]
  additionalInfo: AdditionalInfo
}

export interface ResumeTemplate {
  id: string
  name: string
  description: string
  preview: string
  category: 'modern' | 'classic' | 'creative' | 'minimal'
  colors: {
    primary: string
    secondary: string
    accent: string
    text: string
    background: string
  }
}