import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FileText, Edit3, Download, Share2, Trash2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/UI/Button'

export default function Dashboard() {
  const { user } = useAuth()
  const [resumes] = useState([
    {
      id: '1',
      title: 'Software Engineer Resume',
      template: 'Modern Professional',
      lastModified: '2024-01-15',
      isPublic: false
    },
    {
      id: '2',
      title: 'Frontend Developer CV',
      template: 'Creative Teal',
      lastModified: '2024-01-10',
      isPublic: true
    }
  ])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.email?.split('@')[0]}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your resumes and create new ones
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link to="/builder" className="group">
            <div className="bg-white rounded-lg shadow-sm border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors p-6 text-center">
              <Plus className="h-12 w-12 text-gray-400 group-hover:text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Create New Resume
              </h3>
              <p className="text-gray-600 text-sm">
                Start building your professional resume
              </p>
            </div>
          </Link>

          <div className="bg-blue-600 text-white rounded-lg shadow-sm p-6">
            <FileText className="h-12 w-12 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {resumes.length} Resumes
            </h3>
            <p className="text-blue-100 text-sm">
              Your resume collection
            </p>
          </div>

          <div className="bg-green-600 text-white rounded-lg shadow-sm p-6">
            <Share2 className="h-12 w-12 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {resumes.filter(r => r.isPublic).length} Shared
            </h3>
            <p className="text-green-100 text-sm">
              Public resume links
            </p>
          </div>
        </div>

        {/* Resume List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Your Resumes</h2>
          </div>

          {resumes.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No resumes yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first professional resume
              </p>
              <Link to="/builder">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Resume
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {resumes.map((resume) => (
                <div key={resume.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {resume.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Template: {resume.template}
                      </p>
                      <p className="text-xs text-gray-500">
                        Last modified: {formatDate(resume.lastModified)}
                      </p>
                      {resume.isPublic && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                          Public
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        title="Edit Resume"
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        title="Download PDF"
                        className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        title="Share Resume"
                        className="p-2 text-gray-400 hover:text-yellow-600 transition-colors"
                      >
                        <Share2 className="h-4 w-4" />
                      </button>
                      <button
                        title="Delete Resume"
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
          </div>
          
          <div className="px-6 py-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <p className="text-sm text-gray-600">
                  Created <span className="font-medium">Software Engineer Resume</span> on Jan 15, 2024
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <p className="text-sm text-gray-600">
                  Downloaded <span className="font-medium">Frontend Developer CV</span> on Jan 12, 2024
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <p className="text-sm text-gray-600">
                  Shared <span className="font-medium">Frontend Developer CV</span> on Jan 10, 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}