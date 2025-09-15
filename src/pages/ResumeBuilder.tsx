import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Eye, Linkedin } from 'lucide-react'
import LinkedInImport from '../components/Resume/LinkedInImport'
import PersonalInfoForm from '../components/Resume/PersonalInfoForm'
import ExperienceForm from '../components/Resume/ExperienceForm'
import EducationForm from '../components/Resume/EducationForm'
import SkillsForm from '../components/Resume/SkillsForm'
import ProjectsForm from '../components/Resume/ProjectsForm'
import ResumePreview from '../components/Resume/ResumePreview'
import Button from '../components/UI/Button'
import { useResume } from '../contexts/ResumeContext'

const steps = [
  { id: 'linkedin', title: 'LinkedIn Import', component: LinkedInImport },
  { id: 'personal', title: 'Personal Info', component: PersonalInfoForm },
  { id: 'experience', title: 'Experience', component: ExperienceForm },
  { id: 'education', title: 'Education', component: EducationForm },
  { id: 'skills', title: 'Skills', component: SkillsForm },
  { id: 'projects', title: 'Projects', component: ProjectsForm },
  { id: 'preview', title: 'Preview', component: ResumePreview }
]

export default function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(0)
  const { resumeData } = useResume()

  const CurrentComponent = steps[currentStep].component

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Progress Bar */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between overflow-x-auto pb-2">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div
                  className={`flex items-center cursor-pointer whitespace-nowrap ${
                    index <= currentStep ? 'text-blue-600' : 'text-gray-400'
                  }`}
                  onClick={() => goToStep(index)}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 text-sm sm:text-base ${
                      index < currentStep
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : index === currentStep
                        ? 'border-blue-600 text-blue-600 bg-white'
                        : 'border-gray-300 text-gray-400 bg-white'
                    }`}
                  >
                    {step.id === 'linkedin' ? <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" /> : index}
                  </div>
                  <span className="ml-2 text-xs sm:text-sm font-medium hidden sm:block">
                    {step.title}
                  </span>
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 sm:mx-4 min-w-[20px] ${
                      index < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Mobile step indicator */}
          <div className="sm:hidden text-center mt-4">
            <span className="text-sm font-medium text-gray-600">
              {steps[currentStep].title}
            </span>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            currentStep === steps.length - 1 ? '' : 'lg:grid-cols-3'
          } gap-6 lg:gap-8`}
        >
          {/* Form Section */}
          <div className={currentStep === steps.length - 1 ? '' : 'lg:col-span-2'}>
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
              <CurrentComponent />
            </div>
          </div>

          {/* Preview Section (desktop compact) */}
          {currentStep !== steps.length - 1 && (
            <div className="lg:col-span-1 hidden lg:block">
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 sticky top-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
                  <Button variant="outline" size="sm" onClick={() => goToStep(steps.length - 1)}>
                    <Eye className="h-4 w-4 mr-2" />
                    Full Preview
                  </Button>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 aspect-[8.5/11] overflow-auto">
                  <div
                    className="bg-white shadow-sm rounded p-3 sm:p-4 text-xs transform scale-75 origin-top-left"
                    style={{ width: '133%', height: '133%' }}
                  >
                    {/* Compact Preview Content */}
                    <div className="text-center mb-3">
                      <h1 className="text-sm font-bold text-gray-900 mb-1">
                        {resumeData.personalInfo.fullName || 'Your Name'}
                      </h1>
                      <div className="text-xs text-gray-600 space-y-1">
                        <p>{resumeData.personalInfo.email || 'your.email@example.com'}</p>
                        <p>{resumeData.personalInfo.phone || '(555) 123-4567'}</p>
                      </div>
                    </div>

                    {resumeData.personalInfo.summary && (
                      <div className="mb-3">
                        <h2 className="text-xs font-semibold text-gray-900 border-b border-gray-300 mb-1">
                          SUMMARY
                        </h2>
                        <p className="text-gray-700 leading-tight text-xs">
                          {resumeData.personalInfo.summary.substring(0, 150)}...
                        </p>
                      </div>
                    )}

                    {resumeData.experience.length > 0 && (
                      <div className="mb-3">
                        <h2 className="text-xs font-semibold text-gray-900 border-b border-gray-300 mb-1">
                          EXPERIENCE
                        </h2>
                        {resumeData.experience.slice(0, 2).map((exp, i) => (
                          <div key={i} className="mb-2">
                            <h3 className="font-medium text-gray-900 text-xs">{exp.position}</h3>
                            <p className="text-gray-600 text-xs">{exp.company}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {resumeData.skills.length > 0 && (
                      <div className="mb-3">
                        <h2 className="text-xs font-semibold text-gray-900 border-b border-gray-300 mb-1">
                          SKILLS
                        </h2>
                        {resumeData.skills.slice(0, 2).map((skillGroup, i) => (
                          <div key={i} className="mb-1">
                            <p className="text-xs font-medium text-gray-800">{skillGroup.category}</p>
                            <p className="text-xs text-gray-600">
                              {skillGroup.skills.slice(0, 3).join(', ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div> {/* end grid */}

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 sm:mt-8 space-y-4 sm:space-y-0">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="w-full sm:w-auto order-2 sm:order-1"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="text-sm text-gray-600 order-1 sm:order-2">
            Step {currentStep + 1} of {steps.length}
          </div>

          <Button
            onClick={nextStep}
            disabled={currentStep === steps.length - 1}
            className="w-full sm:w-auto order-3"
          >
            {currentStep === steps.length - 2 ? 'Preview Resume' : 'Next'}
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}
