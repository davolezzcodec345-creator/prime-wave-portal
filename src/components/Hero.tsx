import React from 'react'

const Hero: React.FC = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('application-form')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-slide-up">
          Apply to join{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Prime Wave Agency
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-up animation-delay-200">
          Showcase your skills and join our elite team of professionals.
        </p>
        <p className="text-lg text-gray-500 mb-10 animate-slide-up animation-delay-400">
          Fill out the form below and submit your project. Only selected applicants will be contacted.
        </p>
        <button
          onClick={scrollToForm}
          className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl animate-slide-up animation-delay-600"
        >
          Apply Now →
        </button>
      </div>
    </section>
  )
}

export default Hero