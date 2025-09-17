import React from 'react'
import Card from '../components/Card'
import MetricGraph from '../components/MetricGraph'
import { useRealTimeData } from '../hooks/useRealTimeData'
import { TrendingUp, TrendingDown, Clock, Target } from 'lucide-react'

// Mock analytics data
const incidentTrends = [
  { time: 'Jan', value: 23 },
  { time: 'Feb', value: 18 },
  { time: 'Mar', value: 15 },
  { time: 'Apr', value: 12 },
  { time: 'May', value: 8 },
  { time: 'Jun', value: 6 }
]

const mttrData = [
  { time: 'Week 1', value: 45 },
  { time: 'Week 2', value: 38 },
  { time: 'Week 3', value: 32 },
  { time: 'Week 4', value: 28 },
  { time: 'Week 5', value: 22 },
  { time: 'Week 6', value: 18 }
]

const preventionData = [
  { time: 'Mon', value: 5 },
  { time: 'Tue', value: 8 },
  { time: 'Wed', value: 3 },
  { time: 'Thu', value: 12 },
  { time: 'Fri', value: 7 },
  { time: 'Sat', value: 2 },
  { time: 'Sun', value: 4 }
]

function Analytics() {
  const { alerts } = useRealTimeData()
  
  const preventedIncidents = alerts.filter(a => a.predicted && a.status === 'resolved').length
  const avgResolutionTime = 18 // minutes
  const systemUptime = 99.94
  const costSavings = 45000 // dollars

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-dark-text-primary mb-2">Analytics & Insights</h1>
          <p className="text-dark-text-secondary">Deep insights into your system reliability and AI performance</p>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">{preventedIncidents}</h3>
          <p className="text-dark-text-secondary">Incidents Prevented</p>
          <p className="text-green-400 text-sm mt-1">↑ 34% this month</p>
        </Card>
        
        <Card className="text-center">
          <Clock className="w-8 h-8 text-cyan mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">{avgResolutionTime}m</h3>
          <p className="text-dark-text-secondary">Avg Resolution Time</p>
          <p className="text-green-400 text-sm mt-1">↓ 42% improvement</p>
        </Card>
        
        <Card className="text-center">
          <Target className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">{systemUptime}%</h3>
          <p className="text-dark-text-secondary">System Uptime</p>
          <p className="text-green-400 text-sm mt-1">Above SLA target</p>
        </Card>
        
        <Card className="text-center">
          <TrendingDown className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-dark-text-primary mb-1">${costSavings.toLocaleString()}</h3>
          <p className="text-dark-text-secondary">Cost Savings</p>
          <p className="text-green-400 text-sm mt-1">This quarter</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card elevated>
          <MetricGraph 
            data={incidentTrends} 
            title="Incident Trends (Monthly)" 
            color="#10b981" 
            type="line"
          />
        </Card>
        
        <Card elevated>
          <MetricGraph 
            data={mttrData} 
            title="Mean Time to Recovery (Minutes)" 
            color="#3b82f6" 
            type="line"
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card elevated>
          <MetricGraph 
            data={preventionData} 
            title="Daily Incident Prevention" 
            color="#f59e0b" 
            type="bar"
          />
        </Card>
        
        <Card elevated>
          <div className="space-y-6">
            <h3 className="text-dark-text-primary font-medium mb-4">AI Performance Metrics</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Prediction Accuracy</span>
                <span className="text-dark-text-primary font-bold">94.2%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '94.2%' }}></div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">False Positive Rate</span>
                <span className="text-dark-text-primary font-bold">3.1%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '3.1%' }}></div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Playbook Success Rate</span>
                <span className="text-dark-text-primary font-bold">91.7%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-cyan h-2 rounded-full" style={{ width: '91.7%' }}></div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Alert Fatigue Reduction</span>
                <span className="text-dark-text-primary font-bold">67%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-purple-400 h-2 rounded-full" style={{ width: '67%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* ROI Analysis */}
      <Card>
        <h3 className="text-dark-text-primary font-medium mb-6">Return on Investment Analysis</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-dark-surface rounded-lg border border-dark-border">
            <h4 className="text-dark-text-primary font-medium mb-2">Time Saved</h4>
            <p className="text-3xl font-bold text-green-400 mb-1">340h</p>
            <p className="text-dark-text-secondary text-sm">Engineering hours per month</p>
          </div>
          
          <div className="text-center p-4 bg-dark-surface rounded-lg border border-dark-border">
            <h4 className="text-dark-text-primary font-medium mb-2">Downtime Prevented</h4>
            <p className="text-3xl font-bold text-cyan mb-1">99.2%</p>
            <p className="text-dark-text-secondary text-sm">Potential incidents caught</p>
          </div>
          
          <div className="text-center p-4 bg-dark-surface rounded-lg border border-dark-border">
            <h4 className="text-dark-text-primary font-medium mb-2">Revenue Protected</h4>
            <p className="text-3xl font-bold text-purple-400 mb-1">$2.1M</p>
            <p className="text-dark-text-secondary text-sm">From prevented outages</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analytics