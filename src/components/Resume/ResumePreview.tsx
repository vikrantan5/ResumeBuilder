import React from 'react'
import { Download, Share2, Eye } from 'lucide-react'
import { useResume } from '../../contexts/ResumeContext'
import { formatDate } from '../../lib/utils'
import Button from '../UI/Button'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import toast from 'react-hot-toast'

export default function ResumePreview() {
  const { resumeData, selectedTemplate } = useResume()

  const downloadPDF = async () => {
    const element = document.getElementById('resume-preview')
    if (!element) return

    try {
      toast.loading('Generating PDF...', { id: 'pdf-generation' })
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const imgY = 0

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)
      pdf.save(`${resumeData.personalInfo.fullName || 'Resume'}.pdf`)
      
      toast.success('PDF downloaded successfully!', { id: 'pdf-generation' })
    } catch (error) {
      toast.error('Failed to generate PDF', { id: 'pdf-generation' })
    }
  }

  const shareResume = () => {
    // In a real app, this would generate a shareable link
    toast.success('Shareable link copied to clipboard!')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Preview</h2>
          <p className="text-gray-600">Review your resume before downloading</p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <Button variant="outline" onClick={shareResume} className="w-full sm:w-auto">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button onClick={downloadPDF} className="w-full sm:w-auto">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Resume Preview */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div 
          id="resume-preview" 
          className="bg-white p-8 max-w-4xl mx-auto"
          style={{ 
            minHeight: '297mm',
            fontFamily: 'Inter, sans-serif',
            color: selectedTemplate.colors.text,
            lineHeight: '1.5'
          }}
        >
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b-2" style={{ borderColor: selectedTemplate.colors.primary }}>
            <h1 
              className="text-4xl font-bold mb-3"
              style={{ color: selectedTemplate.colors.primary }}
            >
              {resumeData.personalInfo.fullName || 'Your Name'}
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              {resumeData.personalInfo.email && (
                <span>{resumeData.personalInfo.email}</span>
              )}
              {resumeData.personalInfo.phone && (
                <span>{resumeData.personalInfo.phone}</span>
              )}
              {resumeData.personalInfo.address && (
                <span>{resumeData.personalInfo.address}</span>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm">
              {resumeData.personalInfo.linkedin && (
                <a href={resumeData.personalInfo.linkedin} className="text-blue-600 hover:underline">
                  LinkedIn
                </a>
              )}
              {resumeData.personalInfo.github && (
                <a href={resumeData.personalInfo.github} className="text-blue-600 hover:underline">
                  GitHub
                </a>
              )}
              {resumeData.personalInfo.portfolio && (
                <a href={resumeData.personalInfo.portfolio} className="text-blue-600 hover:underline">
                  Portfolio
                </a>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {resumeData.personalInfo.summary && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-3 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {resumeData.personalInfo.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {resumeData.experience.length > 0 && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-4 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                PROFESSIONAL EXPERIENCE
              </h2>
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="mb-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: selectedTemplate.colors.secondary }}>
                        {exp.position}
                      </h3>
                      <p className="text-gray-700 font-medium">{exp.company}</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 sm:mt-0">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 mb-2">{exp.description}</p>
                  )}
                  {exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {resumeData.education.length > 0 && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-4 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                EDUCATION
              </h2>
              {resumeData.education.map((edu, index) => (
                <div key={index} className="mb-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: selectedTemplate.colors.secondary }}>
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-gray-700 font-medium">{edu.institution}</p>
                      {edu.gpa && (
                        <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 sm:mt-0">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </p>
                  </div>
                  {edu.description && (
                    <p className="text-gray-700 mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {resumeData.skills.length > 0 && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-4 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                TECHNICAL SKILLS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resumeData.skills.map((skillGroup, index) => (
                  <div key={index}>
                    <h3 className="font-semibold mb-2" style={{ color: selectedTemplate.colors.secondary }}>
                      {skillGroup.category}
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {skillGroup.skills.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resumeData.projects.length > 0 && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-4 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                PROJECTS
              </h2>
              {resumeData.projects.map((project, index) => (
                <div key={index} className="mb-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: selectedTemplate.colors.secondary }}>
                        {project.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Technologies: {project.technologies.join(', ')}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 sm:mt-0">
                      {formatDate(project.startDate)} - {formatDate(project.endDate)}
                    </p>
                  </div>
                  <p className="text-gray-700 mb-2">{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {project.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <div className="flex space-x-4 mt-2 text-sm">
                    {project.githubUrl && (
                      <span className="text-blue-600">GitHub: {project.githubUrl}</span>
                    )}
                    {project.liveUrl && (
                      <span className="text-blue-600">Live: {project.liveUrl}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Achievements */}
          {resumeData.achievements.length > 0 && (
            <div className="mb-8">
              <h2 
                className="text-xl font-bold mb-4 pb-2 border-b"
                style={{ color: selectedTemplate.colors.primary, borderColor: selectedTemplate.colors.accent }}
              >
                ACHIEVEMENTS & CERTIFICATIONS
              </h2>
              {resumeData.achievements.map((achievement, index) => (
                <div key={index} className="mb-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                    <div>
                      <h3 className="font-semibold" style={{ color: selectedTemplate.colors.secondary }}>
                        {achievement.title}
                      </h3>
                      {achievement.issuer && (
                        <p className="text-gray-700">{achievement.issuer}</p>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 sm:mt-0">
                      {formatDate(achievement.date)}
                    </p>
                  </div>
                  {achievement.description && (
                    <p className="text-gray-700 text-sm mt-1">{achievement.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}