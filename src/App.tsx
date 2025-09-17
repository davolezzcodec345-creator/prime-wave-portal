import React, { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Header from './components/Header'
import Hero from './components/Hero'
import ApplicationForm from './components/ApplicationForm'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'

function App() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAdminLogin, setShowAdminLogin] = useState(false)

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAdmin(!!session)
      setIsLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(!!session)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Check for admin route
  useEffect(() => {
    if (window.location.pathname === '/admin' || window.location.hash === '#admin') {
      setShowAdminLogin(true)
    }
  }, [])

  const handleAdminLogin = () => {
    setIsAdmin(true)
    setShowAdminLogin(false)
  }

  const handleAdminLogout = async () => {
    await supabase.auth.signOut()
    setIsAdmin(false)
    setShowAdminLogin(false)
    window.history.pushState({}, '', '/')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Show admin dashboard if authenticated
  if (isAdmin) {
    return <AdminDashboard onLogout={handleAdminLogout} />
  }

  // Show admin login if requested
  if (showAdminLogin) {
    return <AdminLogin onLogin={handleAdminLogin} />
  }

  // Show main landing page
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ApplicationForm />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-xl font-bold">Prime Wave</span>
              </div>
              <p className="text-gray-400">
                Building the future with exceptional talent and innovative solutions.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="/admin" className="hover:text-white transition-colors">Admin Portal</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="text-gray-400">
                <p>Email: contact@primewave.com</p>
                <p>Phone: +1 (555) 123-4567</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Prime Wave Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App