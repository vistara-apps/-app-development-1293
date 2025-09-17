import React from 'react'
import { AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react'

const severityConfig = {
  critical: { 
    color: 'text-red-400', 
    bg: 'bg-red-500/20', 
    border: 'border-red-500/30',
    icon: AlertTriangle 
  },
  high: { 
    color: 'text-orange-400', 
    bg: 'bg-orange-500/20', 
    border: 'border-orange-500/30',
    icon: AlertTriangle 
  },
  medium: { 
    color: 'text-yellow-400', 
    bg: 'bg-yellow-500/20', 
    border: 'border-yellow-500/30',
    icon: Clock 
  },
  low: { 
    color: 'text-blue-400', 
    bg: 'bg-blue-500/20', 
    border: 'border-blue-500/30',
    icon: Clock 
  }
}

function AlertItem({ alert, onRunPlaybook }) {
  const config = severityConfig[alert.severity]
  const Icon = config.icon

  return (
    <div className={`
      p-4 rounded-lg border glass-morphism
      ${config.bg} ${config.border}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Icon className={`w-5 h-5 ${config.color}`} />
            <span className={`px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.color} border ${config.border}`}>
              {alert.severity.toUpperCase()}
            </span>
            {alert.predicted && (
              <span className="px-2 py-1 rounded text-xs font-medium bg-cyan/20 text-cyan border border-cyan/30">
                AI PREDICTED
              </span>
            )}
          </div>
          
          <h3 className="text-dark-text-primary font-medium mb-1">{alert.message}</h3>
          <p className="text-dark-text-secondary text-sm mb-2">{alert.rootCause}</p>
          
          <div className="flex items-center space-x-4 text-xs text-dark-text-secondary">
            <span>{new Date(alert.timestamp).toLocaleString()}</span>
            <span>Project: {alert.projectId}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          {alert.status === 'resolved' ? (
            <CheckCircle className="w-5 h-5 text-green-400" />
          ) : (
            <button
              onClick={() => onRunPlaybook(alert.alertId)}
              className="flex items-center space-x-1 px-3 py-1 bg-cyan/20 text-cyan border border-cyan/30 rounded hover:bg-cyan/30 transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span className="text-sm">Run Playbook</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AlertItem