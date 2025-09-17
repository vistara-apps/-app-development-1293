import React, { useState } from 'react'
import Card from '../components/Card'
import { Database, Plus, CheckCircle, AlertCircle, Clock } from 'lucide-react'

const mockDataSources = [
  {
    id: 'ds-1',
    name: 'Production Logs',
    type: 'logs',
    status: 'connected',
    endpointUrl: 'https://logs.production.app/api/v1',
    lastSync: '2024-01-15T14:30:00Z'
  },
  {
    id: 'ds-2',
    name: 'Kubernetes Metrics',
    type: 'metrics',
    status: 'connected',
    endpointUrl: 'https://prometheus.k8s.cluster/metrics',
    lastSync: '2024-01-15T14:28:00Z'
  },
  {
    id: 'ds-3',
    name: 'Application Traces',
    type: 'traces',
    status: 'disconnected',
    endpointUrl: 'https://jaeger.tracing.service/api/traces',
    lastSync: '2024-01-15T12:15:00Z'
  },
  {
    id: 'ds-4',
    name: 'Database Metrics',
    type: 'metrics',
    status: 'syncing',
    endpointUrl: 'https://db-metrics.internal/api/v2',
    lastSync: '2024-01-15T14:25:00Z'
  }
]

const statusConfig = {
  connected: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
  disconnected: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
  syncing: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' }
}

function DataSources() {
  const [dataSources, setDataSources] = useState(mockDataSources)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newDataSource, setNewDataSource] = useState({
    name: '',
    type: 'logs',
    endpointUrl: '',
    credentials: ''
  })

  const handleAddDataSource = (e) => {
    e.preventDefault()
    const newDS = {
      id: `ds-${Date.now()}`,
      ...newDataSource,
      status: 'syncing',
      lastSync: new Date().toISOString()
    }
    setDataSources([...dataSources, newDS])
    setNewDataSource({ name: '', type: 'logs', endpointUrl: '', credentials: '' })
    setShowAddForm(false)
    
    // Simulate connection after 3 seconds
    setTimeout(() => {
      setDataSources(prev => prev.map(ds => 
        ds.id === newDS.id ? { ...ds, status: 'connected' } : ds
      ))
    }, 3000)
  }

  const toggleConnection = (id) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === id 
        ? { 
            ...ds, 
            status: ds.status === 'connected' ? 'disconnected' : 'syncing',
            lastSync: new Date().toISOString()
          }
        : ds
    ))
    
    // If reconnecting, simulate successful connection
    const ds = dataSources.find(d => d.id === id)
    if (ds?.status !== 'connected') {
      setTimeout(() => {
        setDataSources(prev => prev.map(ds => 
          ds.id === id ? { ...ds, status: 'connected' } : ds
        ))
      }, 2000)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-dark-text-primary mb-2">Data Sources</h1>
          <p className="text-dark-text-secondary">Configure and manage your observability data sources</p>
        </div>
        
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan/20 text-cyan border border-cyan/30 rounded-lg hover:bg-cyan/30 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Data Source</span>
        </button>
      </div>

      {/* Add Data Source Form */}
      {showAddForm && (
        <Card>
          <form onSubmit={handleAddDataSource} className="space-y-4">
            <h3 className="text-dark-text-primary font-medium mb-4">Add New Data Source</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-dark-text-secondary text-sm mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={newDataSource.name}
                  onChange={(e) => setNewDataSource({...newDataSource, name: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan"
                  placeholder="Production API Logs"
                />
              </div>
              
              <div>
                <label className="block text-dark-text-secondary text-sm mb-2">Type</label>
                <select
                  value={newDataSource.type}
                  onChange={(e) => setNewDataSource({...newDataSource, type: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan"
                >
                  <option value="logs">Logs</option>
                  <option value="metrics">Metrics</option>
                  <option value="traces">Traces</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-dark-text-secondary text-sm mb-2">Endpoint URL</label>
              <input
                type="url"
                required
                value={newDataSource.endpointUrl}
                onChange={(e) => setNewDataSource({...newDataSource, endpointUrl: e.target.value})}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan"
                placeholder="https://api.example.com/logs"
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-cyan/20 text-cyan border border-cyan/30 rounded-lg hover:bg-cyan/30 transition-colors"
              >
                Add Data Source
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-dark-text-secondary border border-dark-border rounded-lg hover:text-dark-text-primary hover:border-dark-text-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Data Sources List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {dataSources.map(dataSource => {
          const config = statusConfig[dataSource.status]
          const StatusIcon = config.icon
          
          return (
            <Card key={dataSource.id} className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Database className="w-6 h-6 text-cyan" />
                  <div>
                    <h3 className="text-dark-text-primary font-medium">{dataSource.name}</h3>
                    <p className="text-dark-text-secondary text-sm">{dataSource.type.toUpperCase()}</p>
                  </div>
                </div>
                
                <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs ${config.bg} ${config.border}`}>
                  <StatusIcon className={`w-3 h-3 ${config.color}`} />
                  <span className={config.color}>{dataSource.status.toUpperCase()}</span>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div>
                  <span className="text-dark-text-secondary text-sm">Endpoint:</span>
                  <p className="text-dark-text-primary text-sm font-mono break-all">{dataSource.endpointUrl}</p>
                </div>
                <div>
                  <span className="text-dark-text-secondary text-sm">Last Sync:</span>
                  <p className="text-dark-text-primary text-sm">{new Date(dataSource.lastSync).toLocaleString()}</p>
                </div>
              </div>
              
              <button
                onClick={() => toggleConnection(dataSource.id)}
                className={`w-full py-2 rounded transition-colors ${
                  dataSource.status === 'connected'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                    : 'bg-cyan/20 text-cyan border border-cyan/30 hover:bg-cyan/30'
                }`}
              >
                {dataSource.status === 'connected' ? 'Disconnect' : 'Connect'}
              </button>
            </Card>
          )
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-1">
            {dataSources.filter(ds => ds.status === 'connected').length}
          </h3>
          <p className="text-dark-text-secondary">Connected</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-yellow-400 mb-1">
            {dataSources.filter(ds => ds.status === 'syncing').length}
          </h3>
          <p className="text-dark-text-secondary">Syncing</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-red-400 mb-1">
            {dataSources.filter(ds => ds.status === 'disconnected').length}
          </h3>
          <p className="text-dark-text-secondary">Disconnected</p>
        </Card>
      </div>
    </div>
  )
}

export default DataSources