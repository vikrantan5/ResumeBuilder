import React, { useState } from 'react'
import { Plus, Trash2, Edit3, FolderOpen, ExternalLink, Github } from 'lucide-react'
import { useResume } from '../../contexts/ResumeContext'
import { Project } from '../../types/resume'
import { generateId, formatDate } from '../../lib/utils'
import Button from '../UI/Button'

export default function ProjectsForm() {
  const { resumeData, updateResumeData } = useResume()
  const { projects } = resumeData
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Project>({
    id: '',
    name: '',
    description: '',
    technologies: [],
    startDate: '',
    endDate: '',
    githubUrl: '',
    liveUrl: '',
    highlights: ['']
  })
  const [currentTech, setCurrentTech] = useState('')

  const handleAdd = () => {
    const newProject = { 
      ...formData, 
      id: generateId(),
      technologies: formData.technologies.filter(tech => tech.trim()),
      highlights: formData.highlights.filter(highlight => highlight.trim())
    }
    updateResumeData({ projects: [...projects, newProject] })
    resetForm()
  }

  const handleEdit = (project: Project) => {
    setFormData({
      ...project,
      highlights: project.highlights.length > 0 ? project.highlights : ['']
    })
    setEditingId(project.id)
  }

  const handleUpdate = () => {
    const updatedProjects = projects.map(project => 
      project.id === editingId 
        ? { 
            ...formData, 
            technologies: formData.technologies.filter(tech => tech.trim()),
            highlights: formData.highlights.filter(highlight => highlight.trim())
          }
        : project
    )
    updateResumeData({ projects: updatedProjects })
    resetForm()
  }

  const handleDelete = (id: string) => {
    updateResumeData({ projects: projects.filter(project => project.id !== id) })
  }

  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      description: '',
      technologies: [],
      startDate: '',
      endDate: '',
      githubUrl: '',
      liveUrl: '',
      highlights: ['']
    })
    setCurrentTech('')
    setEditingId(null)
  }

  const addTechnology = () => {
    if (currentTech.trim() && !formData.technologies.includes(currentTech.trim())) {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, currentTech.trim()]
      })
      setCurrentTech('')
    }
  }

  const removeTechnology = (techToRemove: string) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter(tech => tech !== techToRemove)
    })
  }

  const handleHighlightChange = (index: number, value: string) => {
    const newHighlights = [...formData.highlights]
    newHighlights[index] = value
    setFormData({ ...formData, highlights: newHighlights })
  }

  const addHighlight = () => {
    setFormData({ ...formData, highlights: [...formData.highlights, ''] })
  }

  const removeHighlight = (index: number) => {
    setFormData({ 
      ...formData, 
      highlights: formData.highlights.filter((_, i) => i !== index) 
    })
  }

  const handleTechKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTechnology()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Projects</h2>
        <p className="text-gray-600">Showcase your best work and personal projects</p>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <FolderOpen className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-lg text-gray-900">{project.name}</h3>
                </div>
                <p className="text-gray-700 mb-2">{project.description}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {formatDate(project.startDate)} - {formatDate(project.endDate)}
                </p>
                
                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="mb-2">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap gap-3 text-sm">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-800"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => handleEdit(project)}
                  className="text-blue-600 hover:text-blue-800 p-1"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="text-red-600 hover:text-red-800 p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form */}
      <div className="bg-white border border-gray-200 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">
          {editingId ? 'Edit Project' : 'Add Project'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="E-commerce Platform"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Technologies Used
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={currentTech}
                onChange={(e) => setCurrentTech(e.target.value)}
                onKeyPress={handleTechKeyPress}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="React, Node.js, MongoDB..."
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addTechnology}
                disabled={!currentTech.trim()}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {formData.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTechnology(tech)}
                      className="ml-1 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date *
            </label>
            <input
              type="month"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date *
            </label>
            <input
              type="month"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub URL
            </label>
            <input
              type="url"
              value={formData.githubUrl}
              onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://github.com/username/project"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Live Demo URL
            </label>
            <input
              type="url"
              value={formData.liveUrl}
              onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://project-demo.com"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Brief description of the project, its purpose, and your role..."
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Key Highlights & Achievements
          </label>
          {formData.highlights.map((highlight, index) => (
            <div key={index} className="flex items-center space-x-2 mb-2">
              <input
                type="text"
                value={highlight}
                onChange={(e) => handleHighlightChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe a key feature, achievement, or technical challenge solved..."
              />
              {formData.highlights.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeHighlight(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addHighlight}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Highlight
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Button
            onClick={editingId ? handleUpdate : handleAdd}
            disabled={!formData.name || !formData.description || !formData.startDate || !formData.endDate}
            className="w-full sm:w-auto"
          >
            {editingId ? 'Update Project' : 'Add Project'}
          </Button>
          {editingId && (
            <Button variant="outline" onClick={resetForm} className="w-full sm:w-auto">
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}