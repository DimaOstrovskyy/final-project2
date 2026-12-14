import React, { useState } from 'react'
import Header from './components/Header'
import DashboardBanner from './components/dashboard-banner/DashboardBanner'

const App = () => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")))
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cities, setCities] = useState([])

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }
  return (
    <div className='min-h-screen overflow-hidden'>
      <Header user={user} onSignUpClick={() => setIsModalOpen(true)} onLogout={handleLogout} />
        <main>
          <DashboardBanner />
        </main>
    </div>
  )
}

export default App