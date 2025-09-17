import React from 'react'
import { Waves } from 'lucide-react'

const Header: React.FC = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('application-form')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 animate-fade-in">
            <Waves className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Prime Wave</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
            <a href="#careers" className="text-gray-700 hover:text-blue-600 transition-colors">Careers</a>
            <a href="#admin" className="text-gray-700 hover:text-blue-600 transition-colors">Admin</a>
            <button
              onClick={scrollToForm}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Apply Now
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header