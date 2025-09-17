import React from 'react'
import Card from '../components/Card'
import MetricGraph from '../components/MetricGraph'
import AlertItem from '../components/AlertItem'
import { useRealTimeData } from '../hooks/useRealTimeData'
import { Shield, AlertTriangle, Zap, TrendingUp } from 'lucide-react'

function Dashboard() {
  const { cpuData, memoryData, errorData, alerts, systemHealth, runPlaybook } = useRealTimeData()
  
  const activeAlerts = alerts.filter(alert => alert.status === 'open')
  const predictedAlerts = alerts.filter(alert => alert.predicted && alert.status === 'open')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-dark-text-primary mb-2">AI Operations Dashboard</h1>
          <p className="text-dark-text-secondary">Proactive monitoring and incident prevention powered by AI</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 font-medium">System Healthy</span>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-dark-text-primary">{systemHealth}%</p>
            <p className="text-dark-text-secondary text-sm">Overall Health</p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <Shield className="w-8 h-8 text-cyan mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">{activeAlerts.length}</h3>
          <p className="text-dark-text-secondary">Active Alerts</p>
        </Card>
        
        <Card className="text-center">
          <AlertTriangle className="w-8 h-8 text-orange-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">{predictedAlerts.length}</h3>
          <p className="text-dark-text-secondary">AI Predictions</p>
        </Card>
        
        <Card className="text-center">
          <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">12</h3>
          <p className="text-dark-text-secondary">Auto-Resolved</p>
        </Card>
        
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">2.3m</h3>
          <p className="text-dark-text-secondary">MTTR Reduction</p>
        </Card>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card elevated>
          <MetricGraph 
            data={cpuData} 
            title="CPU Usage %" 
            color="#ff6b6b" 
            type="line"
          />
        </Card>
        
        <Card elevated>
          <MetricGraph 
            data={memoryData} 
            title="Memory Usage %" 
            color="#4ecdc4" 
            type="line"
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card elevated>
          <MetricGraph 
            data={errorData} 
            title="Error Rate (per minute)" 
            color="#ffe66d" 
            type="bar"
          />
        </Card>
        
        <Card elevated>
          <div className="space-y-4">
            <h3 className="text-dark-text-primary font-medium mb-4">Recent AI Predictions</h3>
            {predictedAlerts.slice(0, 3).map(alert => (
              <AlertItem 
                key={alert.alertId} 
                alert={alert} 
                onRunPlaybook={runPlaybook}
              />
            ))}
            {predictedAlerts.length === 0 && (
              <div className="text-center py-8">
                <Shield className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="text-dark-text-secondary">No predicted incidents detected</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard