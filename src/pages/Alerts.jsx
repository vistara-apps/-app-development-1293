import React, { useState } from 'react'
import Card from '../components/Card'
import AlertItem from '../components/AlertItem'
import { useRealTimeData } from '../hooks/useRealTimeData'
import { AlertTriangle, Filter, Search } from 'lucide-react'

function Alerts() {
  const { alerts, runPlaybook } = useRealTimeData()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = filter === 'all' || 
      (filter === 'open' && alert.status === 'open') ||
      (filter === 'resolved' && alert.status === 'resolved') ||
      (filter === 'predicted' && alert.predicted)
    
    const matchesSearch = alert.message.toLowerCase().includes(search.toLowerCase()) ||
      alert.rootCause.toLowerCase().includes(search.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-dark-text-primary mb-2">Alert Management</h1>
          <p className="text-dark-text-secondary">Monitor and respond to system alerts and AI predictions</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-dark-text-secondary" />
            <div className="flex space-x-2">
              {['all', 'open', 'resolved', 'predicted'].map(filterType => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    filter === filterType
                      ? 'bg-cyan/20 text-cyan border border-cyan/30'
                      : 'text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <Search className="w-5 h-5 text-dark-text-secondary absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search alerts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-cyan"
            />
          </div>
        </div>
      </Card>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => (
            <AlertItem 
              key={alert.alertId} 
              alert={alert} 
              onRunPlaybook={runPlaybook}
            />
          ))
        ) : (
          <Card>
            <div className="text-center py-12">
              <AlertTriangle className="w-16 h-16 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-dark-text-primary font-medium mb-2">No alerts found</h3>
              <p className="text-dark-text-secondary">Try adjusting your filters or search terms</p>
            </div>
          </Card>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-red-400 mb-1">
            {alerts.filter(a => a.severity === 'critical' && a.status === 'open').length}
          </h3>
          <p className="text-dark-text-secondary">Critical Open</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-orange-400 mb-1">
            {alerts.filter(a => a.predicted && a.status === 'open').length}
          </h3>
          <p className="text-dark-text-secondary">AI Predicted</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-1">
            {alerts.filter(a => a.status === 'resolved').length}
          </h3>
          <p className="text-dark-text-secondary">Resolved</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-cyan mb-1">
            {Math.round((alerts.filter(a => a.status === 'resolved').length / alerts.length) * 100)}%
          </h3>
          <p className="text-dark-text-secondary">Resolution Rate</p>
        </Card>
      </div>
    </div>
  )
}

export default Alerts