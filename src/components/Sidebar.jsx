import React from 'react'
import { 
  Shield, 
  AlertTriangle, 
  Database, 
  Zap, 
  BarChart3, 
  Settings,
  Activity
} from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Shield },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'data-sources', label: 'Data Sources', icon: Database },
  { id: 'playbooks', label: 'Playbooks', icon: Zap },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

function Sidebar({ activeView, setActiveView }) {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-dark-surface border-r border-dark-border glass-morphism">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan to-blue-500 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-dark-text-primary">PI360</h1>
            <p className="text-sm text-dark-text-secondary">AI Ops Assistant</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                  isActive 
                    ? 'bg-cyan/20 text-cyan border border-cyan/30 neon-glow' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-surface-elevated'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
      
      <div className="absolute bottom-6 left-6 right-6">
        <div className="p-4 bg-dark-surface-elevated rounded-lg border border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">JD</span>
            </div>
            <div>
              <p className="text-dark-text-primary text-sm font-medium">John Doe</p>
              <p className="text-dark-text-secondary text-xs">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar