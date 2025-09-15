import { ResumeTemplate } from '../types/resume'

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'modern-blue',
    name: 'Modern Professional',
    description: 'Clean and professional with blue accents',
    preview: '/templates/modern-blue.jpg',
    category: 'modern',
    colors: {
      primary: '#3B82F6',
      secondary: '#1E40AF',
      accent: '#60A5FA',
      text: '#1F2937',
      background: '#FFFFFF'
    }
  },
  {
    id: 'classic-black',
    name: 'Classic Executive',
    description: 'Timeless black and white design',
    preview: '/templates/classic-black.jpg',
    category: 'classic',
    colors: {
      primary: '#000000',
      secondary: '#374151',
      accent: '#6B7280',
      text: '#111827',
      background: '#FFFFFF'
    }
  },
  {
    id: 'creative-teal',
    name: 'Creative Teal',
    description: 'Modern design with teal highlights',
    preview: '/templates/creative-teal.jpg',
    category: 'creative',
    colors: {
      primary: '#14B8A6',
      secondary: '#0D9488',
      accent: '#5EEAD4',
      text: '#1F2937',
      background: '#FFFFFF'
    }
  },
  {
    id: 'minimal-gray',
    name: 'Minimal Gray',
    description: 'Clean minimal design with gray tones',
    preview: '/templates/minimal-gray.jpg',
    category: 'minimal',
    colors: {
      primary: '#6B7280',
      secondary: '#374151',
      accent: '#9CA3AF',
      text: '#111827',
      background: '#FFFFFF'
    }
  },
  {
    id: 'modern-purple',
    name: 'Modern Purple',
    description: 'Contemporary purple-themed template',
    preview: '/templates/modern-purple.jpg',
    category: 'modern',
    colors: {
      primary: '#8B5CF6',
      secondary: '#7C3AED',
      accent: '#A78BFA',
      text: '#1F2937',
      background: '#FFFFFF'
    }
  },
  {
    id: 'classic-navy',
    name: 'Classic Navy',
    description: 'Professional navy blue template',
    preview: '/templates/classic-navy.jpg',
    category: 'classic',
    colors: {
      primary: '#1E40AF',
      secondary: '#1D4ED8',
      accent: '#3B82F6',
      text: '#1F2937',
      background: '#FFFFFF'
    }
  }
]