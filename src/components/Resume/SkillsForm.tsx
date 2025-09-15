import React, { useState } from 'react'
import { Plus, Trash2, Edit3, Code, X } from 'lucide-react'
import { useResume } from '../../contexts/ResumeContext'
import { Skill } from '../../types/resume'
import { generateId } from '../../lib/utils'
import Button from '../UI/Button'

export default function SkillsForm() {
  const { resumeData, updateResumeData } = useResume()
  const { skills } = resumeData
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Skill>({
    id: '',
    category: '',
    skills: []
  })
  const [currentSkill, setCurrentSkill] = useState('')

  const skillCategories = [
    'Programming Languages',
    'Frontend Technologies',
    'Backend Technologies',
    'Databases',
    'Cloud Platforms',
    'DevOps & Tools',
    'Mobile Development',
    'Design Tools',
    'Soft Skills',
    'Languages',
    'Other'
  ]

  const handleAdd = () => {
    const newSkill = { ...formData, id: generateId() }
    updateResumeData({ skills: [...skills, newSkill] })
    resetForm()
  }

  const handleEdit = (skill: Skill) => {
    setFormData(skill)
    setEditingId(skill.id)
  }

  const handleUpdate = () => {
    const updatedSkills = skills.map(skill => 
      skill.id === editingId ? formData : skill
    )
    updateResumeData({ skills: updatedSkills })
    resetForm()
  }

  const handleDelete = (id: string) => {
    updateResumeData({ skills: skills.filter(skill => skill.id !== id) })
  }

  const resetForm = () => {
    setFormData({
      id: '',
      category: '',
      skills: []
    })
    setCurrentSkill('')
    setEditingId(null)
  }

  const addSkillToList = () => {
    if (currentSkill.trim() && !formData.skills.includes(currentSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, currentSkill.trim()]
      })
      setCurrentSkill('')
    }
  }

  const removeSkillFromList = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkillToList()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Skills</h2>
        <p className="text-gray-600">Showcase your technical and professional skills</p>
      </div>

      {/* Skills List */}
      <div className="space-y-4">
        {skills.map((skillGroup) => (
          <div key={skillGroup.id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-3">
                  <Code className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-lg text-gray-900">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => handleEdit(skillGroup)}
                  className="text-blue-600 hover:text-blue-800 p-1"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(skillGroup.id)}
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
          {editingId ? 'Edit Skill Category' : 'Add Skill Category'}
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Category</option>
              {skillCategories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Skills
            </label>
            <div className="flex space-x-2 mb-3">
              <input
                type="text"
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Type a skill and press Enter or click Add"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addSkillToList}
                disabled={!currentSkill.trim()}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Skills Preview */}
            {formData.skills.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Skills in this category:</p>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkillFromList(skill)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-6">
          <Button
            onClick={editingId ? handleUpdate : handleAdd}
            disabled={!formData.category || formData.skills.length === 0}
            className="w-full sm:w-auto"
          >
            {editingId ? 'Update Skills' : 'Add Skills'}
          </Button>
          {editingId && (
            <Button variant="outline" onClick={resetForm} className="w-full sm:w-auto">
              Cancel
            </Button>
          )}
        </div>
      </div>

      {/* Quick Add Popular Skills */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-3">Popular Skills by Category</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-blue-800 mb-1">Programming:</p>
            <p className="text-blue-700">JavaScript, Python, Java, C++, TypeScript</p>
          </div>
          <div>
            <p className="font-medium text-blue-800 mb-1">Frontend:</p>
            <p className="text-blue-700">React, Vue.js, Angular, HTML5, CSS3</p>
          </div>
          <div>
            <p className="font-medium text-blue-800 mb-1">Backend:</p>
            <p className="text-blue-700">Node.js, Express.js, Django, Spring Boot</p>
          </div>
          <div>
            <p className="font-medium text-blue-800 mb-1">Cloud:</p>
            <p className="text-blue-700">AWS, Azure, Google Cloud, Docker, Kubernetes</p>
          </div>
        </div>
      </div>
    </div>
  )
}