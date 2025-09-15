import React, { useState } from 'react'
import { Plus, Trash2, Edit3 } from 'lucide-react'
import { useResume } from '../../contexts/ResumeContext'
import { Experience } from '../../types/resume'
import { generateId } from '../../lib/utils'
import Button from '../UI/Button'

export default function ExperienceForm() {
  const { resumeData, updateResumeData } = useResume()
  const { experience } = resumeData
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Experience>({
    id: '',
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    achievements: ['']
  })

  const handleAdd = () => {
    const newExp = { ...formData, id: generateId(), achievements: formData.achievements.filter(a => a.trim()) }
    updateResumeData({ experience: [...experience, newExp] })
    resetForm()
  }

  const handleEdit = (exp: Experience) => {
    setFormData(exp)
    setEditingId(exp.id)
  }

  const handleUpdate = () => {
    const updatedExp = experience.map(exp => 
      exp.id === editingId 
        ? { ...formData, achievements: formData.achievements.filter(a => a.trim()) }
        : exp
    )
    updateResumeData({ experience: updatedExp })
    resetForm()
  }

  const handleDelete = (id: string) => {
    updateResumeData({ experience: experience.filter(exp => exp.id !== id) })
  }

  const resetForm = () => {
    setFormData({
      id: '',
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: ['']
    })
    setEditingId(null)
  }

  const handleAchievementChange = (index: number, value: string) => {
    const newAchievements = [...formData.achievements]
    newAchievements[index] = value
    setFormData({ ...formData, achievements: newAchievements })
  }

  const addAchievement = () => {
    setFormData({ ...formData, achievements: [...formData.achievements, ''] })
  }

  const removeAchievement = (index: number) => {
    setFormData({ 
      ...formData, 
      achievements: formData.achievements.filter((_, i) => i !== index) 
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Work Experience</h2>
        <p className="text-gray-600">Add your professional experience</p>
      </div>

      {/* Experience List */}
      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{exp.position}</h3>
                <p className="text-gray-600">{exp.company}</p>
                <p className="text-sm text-gray-500">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(exp)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="text-red-600 hover:text-red-800"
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
          {editingId ? 'Edit Experience' : 'Add Experience'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company *
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Google Inc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Position *
            </label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Software Engineer"
            />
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
              End Date
            </label>
            <input
              type="month"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              disabled={formData.current}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            />
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                id="current"
                checked={formData.current}
                onChange={(e) => setFormData({ ...formData, current: e.target.checked, endDate: e.target.checked ? '' : formData.endDate })}
                className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <label htmlFor="current" className="ml-2 text-sm text-gray-600">
                I currently work here
              </label>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Brief description of your role and responsibilities..."
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Key Achievements
          </label>
          {formData.achievements.map((achievement, index) => (
            <div key={index} className="flex items-center space-x-2 mb-2">
              <input
                type="text"
                value={achievement}
                onChange={(e) => handleAchievementChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe a key achievement or responsibility..."
              />
              {formData.achievements.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeAchievement(index)}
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
            onClick={addAchievement}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Achievement
          </Button>
        </div>

        <div className="flex space-x-3">
          <Button
            onClick={editingId ? handleUpdate : handleAdd}
            disabled={!formData.company || !formData.position || !formData.startDate}
          >
            {editingId ? 'Update Experience' : 'Add Experience'}
          </Button>
          {editingId && (
            <Button variant="outline" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}