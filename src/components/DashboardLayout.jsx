import React from 'react'
import Sidebar from './Sidebar'

function DashboardLayout({ children, activeView, setActiveView }) {
  return (
    <div className="min-h-screen bg-dark-bg grid-pattern">
      <div className="flex">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <main className="flex-1 ml-64">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout