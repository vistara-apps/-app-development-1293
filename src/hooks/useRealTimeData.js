import { useState, useEffect } from 'react'

// Mock data generators
const generateMetricData = (baseValue, variance) => {
  const data = []
  const now = new Date()
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now - i * 60 * 60 * 1000)
    const value = baseValue + (Math.random() - 0.5) * variance
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: Math.round(value * 100) / 100
    })
  }
  
  return data
}

const generateAlerts = () => {
  const messages = [
    'High CPU usage detected on production server',
    'Memory leak detected in user-service',
    'Database connection pool exhausted',
    'Unusual spike in error rates',
    'Disk space running low on backup server',
    'Network latency increased beyond threshold'
  ]
  
  const severities = ['critical', 'high', 'medium', 'low']
  const statuses = ['open', 'resolved']
  
  return Array.from({ length: 8 }, (_, i) => ({
    alertId: `alert-${i + 1}`,
    projectId: `project-${Math.floor(Math.random() * 3) + 1}`,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    severity: severities[Math.floor(Math.random() * severities.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    status: Math.random() > 0.7 ? 'resolved' : 'open',
    predicted: Math.random() > 0.6,
    rootCause: 'Identified through AI correlation analysis of logs and metrics'
  }))
}

export function useRealTimeData() {
  const [cpuData, setCpuData] = useState([])
  const [memoryData, setMemoryData] = useState([])
  const [errorData, setErrorData] = useState([])
  const [alerts, setAlerts] = useState([])
  const [systemHealth, setSystemHealth] = useState(98.5)

  useEffect(() => {
    // Initialize data
    setCpuData(generateMetricData(65, 20))
    setMemoryData(generateMetricData(78, 15))
    setErrorData(generateMetricData(12, 8))
    setAlerts(generateAlerts())

    // Update data every 5 seconds
    const interval = setInterval(() => {
      setCpuData(prev => {
        const newData = [...prev.slice(1)]
        const lastValue = prev[prev.length - 1]?.value || 65
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          value: Math.round((lastValue + (Math.random() - 0.5) * 10) * 100) / 100
        })
        return newData
      })

      setMemoryData(prev => {
        const newData = [...prev.slice(1)]
        const lastValue = prev[prev.length - 1]?.value || 78
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          value: Math.round((lastValue + (Math.random() - 0.5) * 8) * 100) / 100
        })
        return newData
      })

      setErrorData(prev => {
        const newData = [...prev.slice(1)]
        const lastValue = prev[prev.length - 1]?.value || 12
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          value: Math.max(0, Math.round((lastValue + (Math.random() - 0.5) * 6) * 100) / 100)
        })
        return newData
      })

      // Occasionally update system health
      if (Math.random() > 0.8) {
        setSystemHealth(prev => Math.round((prev + (Math.random() - 0.5) * 2) * 100) / 100)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const runPlaybook = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: 'resolved' }
        : alert
    ))
  }

  return {
    cpuData,
    memoryData,
    errorData,
    alerts,
    systemHealth,
    runPlaybook
  }
}