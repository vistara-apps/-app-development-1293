import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Alerts from './pages/Alerts'
import DataSources from './pages/DataSources'
import Playbooks from './pages/Playbooks'
import Analytics from './pages/Analytics'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'alerts':
        return <Alerts />
      case 'data-sources':
        return <DataSources />
      case 'playbooks':
        return <Playbooks />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard />
    }
  }

  return (
    <DashboardLayout activeView={activeView} setActiveView={setActiveView}>
      {renderView()}
    </DashboardLayout>
  )
}

export default App