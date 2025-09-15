import React, { useState } from 'react'
import { Linkedin, Download, AlertCircle, CheckCircle } from 'lucide-react'
import Button from '../UI/Button'
import { useResume } from '../../contexts/ResumeContext'
import { generateId } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function LinkedInImport() {
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [isImporting, setIsImporting] = useState(false)
  const { updateResumeData } = useResume()

  const handleImport = async () => {
    if (!linkedinUrl.trim()) {
      toast.error('Please enter a LinkedIn profile URL')
      return
    }

    if (!linkedinUrl.includes('linkedin.com/in/')) {
      toast.error('Please enter a valid LinkedIn profile URL')
      return
    }

    setIsImporting(true)
    
    try {
      // Simulate API call - In production, this would call your backend API
      // that uses LinkedIn API or web scraping service
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock data that would come from LinkedIn API
      const mockLinkedInData = {
        personalInfo: {
          fullName: 'Vikrant Singh',
          email: 'vikransinghh@email.com',
          phone: '+1 (555) 8240723044',
          address: 'Kolkata, CA',
          linkedin: linkedinUrl,
          github: 'https://github.com/vikrantan5',
          portfolio: 'https://vikrant.dev',
          summary: 'Experienced Software Engineer with 1.5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading cross-functional teams.'
        },
        experience: [
          {
            id: generateId(),
            company: 'Tech Solutions Inc.',
            position: 'Senior Software Engineer',
            startDate: '2022-01',
            endDate: '',
            current: true,
            description: 'Lead development of enterprise web applications using React and Node.js',
            achievements: [
              'Increased application performance by 40% through optimization',
              'Led a team of 5 developers on critical projects',
              'Implemented CI/CD pipelines reducing deployment time by 60%'
            ]
          },
          {
            id: generateId(),
            company: 'StartupXYZ',
            position: 'Full Stack Developer',
            startDate: '2020-03',
            endDate: '2021-12',
            current: false,
            description: 'Developed and maintained web applications for startup environment',
            achievements: [
              'Built responsive web applications serving 10k+ users',
              'Integrated third-party APIs and payment systems',
              'Collaborated with design team to implement pixel-perfect UIs'
            ]
          }
        ],
        education: [
          {
            id: generateId(),
            institution: 'University of California, Berkeley',
            degree: 'Bachelor of Science',
            field: 'Computer Science',
            startDate: '2016-08',
            endDate: '2020-05',
            gpa: '3.8',
            description: 'Relevant coursework: Data Structures, Algorithms, Software Engineering, Database Systems'
          }
        ],
        skills: [
          {
            id: generateId(),
            category: 'Programming Languages',
            skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go']
          },
          {
            id: generateId(),
            category: 'Frontend Technologies',
            skills: ['React', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS']
          },
          {
            id: generateId(),
            category: 'Backend Technologies',
            skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Redis']
          },
          {
            id: generateId(),
            category: 'Tools & Platforms',
            skills: ['Git', 'Docker', 'AWS', 'Jenkins', 'Kubernetes']
          }
        ],
        projects: [
          {
            id: generateId(),
            name: 'E-commerce Platform',
            description: 'Full-stack e-commerce solution with React frontend and Node.js backend',
            technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
            startDate: '2023-01',
            endDate: '2023-06',
            githubUrl: 'https://github.com/johnsmith/ecommerce-platform',
            liveUrl: 'https://ecommerce-demo.johnsmith.dev',
            highlights: [
              'Implemented secure payment processing with Stripe',
              'Built responsive design supporting mobile and desktop',
              'Achieved 99.9% uptime with proper error handling'
            ]
          }
        ],
        achievements: [
          {
            id: generateId(),
            title: 'AWS Certified Solutions Architect',
            date: '2023-03',
            description: 'Professional certification in cloud architecture and solutions design',
            issuer: 'Amazon Web Services'
          }
        ]
      }

      updateResumeData(mockLinkedInData)
      toast.success('LinkedIn profile imported successfully!')
      
    } catch (error) {
      toast.error('Failed to import LinkedIn profile. Please try again.')
    } finally {
      setIsImporting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Import from LinkedIn</h2>
        <p className="text-gray-600">Automatically populate your resume with LinkedIn profile data</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">How it works:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>Enter your LinkedIn profile URL</li>
              <li>We'll extract your professional information</li>
              <li>Review and edit the imported data</li>
              <li>Generate your professional resume</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn Profile URL *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Linkedin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://linkedin.com/in/your-profile"
            />
          </div>
        </div>

        <Button
          onClick={handleImport}
          disabled={isImporting || !linkedinUrl.trim()}
          className="w-full sm:w-auto"
          size="lg"
        >
          {isImporting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Importing Profile...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Import LinkedIn Profile
            </>
          )}
        </Button>
      </div>

      {isImporting && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <div className="text-sm text-gray-600">
              <p className="font-medium">Importing your LinkedIn profile...</p>
              <p>This may take a few moments while we fetch your data.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}