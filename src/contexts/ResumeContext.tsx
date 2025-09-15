import React, { createContext, useContext, useState } from 'react'
import { ResumeData, ResumeTemplate } from '../types/resume'
import { resumeTemplates } from '../data/templates'

interface ResumeContextType {
  resumeData: ResumeData
  selectedTemplate: ResumeTemplate
  updateResumeData: (data: Partial<ResumeData>) => void
  setSelectedTemplate: (template: ResumeTemplate) => void
  resetResume: () => void
}

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    portfolio: '',
    summary: ''
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  achievements: [],
  additionalInfo: {
    certifications: [],
    languages: [],
    hobbies: [],
    volunteer: []
  }
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined)

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData)
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate>(resumeTemplates[0])

  const updateResumeData = (data: Partial<ResumeData>) => {
    setResumeData(prev => ({ ...prev, ...data }))
  }

  const resetResume = () => {
    setResumeData(initialResumeData)
  }

  const value = {
    resumeData,
    selectedTemplate,
    updateResumeData,
    setSelectedTemplate,
    resetResume
  }

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  )
}

export const useResume = () => {
  const context = useContext(ResumeContext)
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider')
  }
  return context
}