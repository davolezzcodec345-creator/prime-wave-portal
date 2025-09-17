import React, { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Upload, CheckCircle, AlertCircle } from 'lucide-react'

interface FormData {
  full_name: string
  age: string
  location: string
  languages: string
  email: string
  phone: string
  project_link: string
  project_description: string
  why_hire_reason: string
  passport_pictures: File[]
}

const ApplicationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    full_name: '',
    age: '',
    location: '',
    languages: '',
    email: '',
    phone: '',
    project_link: '',
    project_description: '',
    why_hire_reason: '',
    passport_pictures: []
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const fileArray = Array.from(files).slice(0, 2) // Limit to 2 files
      setFormData(prev => ({ ...prev, passport_pictures: fileArray }))
    }
  }

  const uploadFiles = async (files: File[]): Promise<string[]> => {
    const uploadedUrls: string[] = []
    
    // For now, we'll convert files to base64 and store them directly
    // This is a temporary solution until Supabase storage is properly configured
    for (const file of files) {
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.readAsDataURL(file)
      })
      uploadedUrls.push(base64)
    }
    
    return uploadedUrls
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Validate required fields
      const requiredFields = ['full_name', 'age', 'location', 'languages', 'email', 'phone', 'project_link', 'project_description', 'why_hire_reason']
      const missingFields = requiredFields.filter(field => !formData[field as keyof FormData])
      
      if (missingFields.length > 0) {
        throw new Error('Please fill in all required fields')
      }

      if (formData.passport_pictures.length !== 2) {
        throw new Error('Please upload exactly 2 passport-sized pictures')
      }

      // Upload files
      const uploadedUrls = await uploadFiles(formData.passport_pictures)

      // Submit application
      const { error: insertError } = await supabase
        .from('applications')
        .insert({
          full_name: formData.full_name,
          age: parseInt(formData.age),
          location: formData.location,
          languages: formData.languages,
          email: formData.email,
          phone: formData.phone,
          project_link: formData.project_link,
          project_description: formData.project_description,
          why_hire_reason: formData.why_hire_reason,
          passport_pictures: uploadedUrls
        })

      if (insertError) {
        throw new Error(insertError.message)
      }

      setIsSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="application-form" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
            <p className="text-lg text-gray-600 mb-4">
              Your application has been received successfully.
            </p>
            <p className="text-gray-500">
              Only Prime Wave admins can view submissions. We'll contact you if you're selected.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="application-form" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Submit Your Application</h2>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8 text-left">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  <strong>Instructions:</strong>
                </p>
                <ul className="mt-2 text-sm text-blue-600 list-disc list-inside">
                  <li>Fill all fields carefully</li>
                  <li>Upload exactly 2 passport-sized pictures</li>
                  <li>Submit project links instead of file attachments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 animate-fade-in">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                Age *
              </label>
              <input
                type="number"
                id="age"
                name="age"
                min="16"
                max="100"
                value={formData.age}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="languages" className="block text-sm font-medium text-gray-700 mb-1">
                Languages *
              </label>
              <input
                type="text"
                id="languages"
                name="languages"
                placeholder="e.g., English, Spanish, French"
                value={formData.languages}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="project_link" className="block text-sm font-medium text-gray-700 mb-1">
              Project Link *
            </label>
            <input
              type="url"
              id="project_link"
              name="project_link"
              placeholder="https://..."
              value={formData.project_link}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="passport_pictures" className="block text-sm font-medium text-gray-700 mb-1">
              Passport Pictures * (Upload exactly 2 images)
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-400 transition-colors duration-200">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label htmlFor="passport_pictures" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                    <span>Upload files</span>
                    <input
                      id="passport_pictures"
                      name="passport_pictures"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                      required
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                {formData.passport_pictures.length > 0 && (
                  <p className="text-sm text-green-600">
                    {formData.passport_pictures.length} file(s) selected
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="project_description" className="block text-sm font-medium text-gray-700 mb-1">
              Project Description *
            </label>
            <textarea
              id="project_description"
              name="project_description"
              rows={4}
              value={formData.project_description}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical"
              placeholder="Describe your project in detail..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="why_hire_reason" className="block text-sm font-medium text-gray-700 mb-1">
              Why We Should Give You the Job *
            </label>
            <textarea
              id="why_hire_reason"
              name="why_hire_reason"
              rows={4}
              value={formData.why_hire_reason}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical"
              placeholder="Tell us why you're the perfect fit..."
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ApplicationForm