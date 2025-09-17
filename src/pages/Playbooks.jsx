import React, { useState } from 'react'
import Card from '../components/Card'
import { Zap, Plus, Play, Edit, Trash2, CheckCircle, Clock } from 'lucide-react'

const mockPlaybooks = [
  {
    id: 'pb-1',
    name: 'Restart High CPU Service',
    triggerCondition: 'CPU usage > 85% for 5 minutes',
    script: 'kubectl rollout restart deployment/api-service',
    executions: 12,
    successRate: 95,
    lastRun: '2024-01-15T13:45:00Z',
    status: 'active'
  },
  {
    id: 'pb-2',
    name: 'Scale Database Connections',
    triggerCondition: 'Database connection pool > 90%',
    script: 'kubectl scale deployment/db-proxy --replicas=5',
    executions: 8,
    successRate: 100,
    lastRun: '2024-01-15T11:20:00Z',
    status: 'active'
  },
  {
    id: 'pb-3',
    name: 'Clear Cache on Memory Alert',
    triggerCondition: 'Memory usage > 90%',
    script: 'redis-cli flushall && systemctl restart nginx',
    executions: 5,
    successRate: 80,
    lastRun: '2024-01-14T16:30:00Z',
    status: 'paused'
  }
]

function Playbooks() {
  const [playbooks, setPlaybooks] = useState(mockPlaybooks)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingPlaybook, setEditingPlaybook] = useState(null)
  const [newPlaybook, setNewPlaybook] = useState({
    name: '',
    triggerCondition: '',
    script: ''
  })

  const handleAddPlaybook = (e) => {
    e.preventDefault()
    const playbook = {
      id: `pb-${Date.now()}`,
      ...newPlaybook,
      executions: 0,
      successRate: 0,
      lastRun: null,
      status: 'active'
    }
    setPlaybooks([...playbooks, playbook])
    setNewPlaybook({ name: '', triggerCondition: '', script: '' })
    setShowAddForm(false)
  }

  const handleEditPlaybook = (playbook) => {
    setEditingPlaybook(playbook)
    setNewPlaybook({
      name: playbook.name,
      triggerCondition: playbook.triggerCondition,
      script: playbook.script
    })
    setShowAddForm(true)
  }

  const handleUpdatePlaybook = (e) => {
    e.preventDefault()
    setPlaybooks(prev => prev.map(pb =>
      pb.id === editingPlaybook.id
        ? { ...pb, ...newPlaybook }
        : pb
    ))
    setEditingPlaybook(null)
    setNewPlaybook({ name: '', triggerCondition: '', script: '' })
    setShowAddForm(false)
  }

  const togglePlaybookStatus = (id) => {
    setPlaybooks(prev => prev.map(pb =>
      pb.id === id
        ? { ...pb, status: pb.status === 'active' ? 'paused' : 'active' }
        : pb
    ))
  }

  const runPlaybook = (id) => {
    setPlaybooks(prev => prev.map(pb =>
      pb.id === id
        ? {
            ...pb,
            executions: pb.executions + 1,
            lastRun: new Date().toISOString(),
            successRate: Math.min(100, pb.successRate + Math.random() * 5)
          }
        : pb
    ))
  }

  const deletePlaybook = (id) => {
    setPlaybooks(prev => prev.filter(pb => pb.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-dark-text-primary mb-2">Automated Playbooks</h1>
          <p className="text-dark-text-secondary">Create and manage automated remediation workflows</p>
        </div>
        
        <button
          onClick={() => {
            setEditingPlaybook(null)
            setNewPlaybook({ name: '', triggerCondition: '', script: '' })
            setShowAddForm(true)
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan/20 text-cyan border border-cyan/30 rounded-lg hover:bg-cyan/30 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Playbook</span>
        </button>
      </div>

      {/* Add/Edit Playbook Form */}
      {showAddForm && (
        <Card>
          <form onSubmit={editingPlaybook ? handleUpdatePlaybook : handleAddPlaybook} className="space-y-4">
            <h3 className="text-dark-text-primary font-medium mb-4">
              {editingPlaybook ? 'Edit Playbook' : 'Create New Playbook'}
            </h3>
            
            <div>
              <label className="block text-dark-text-secondary text-sm mb-2">Playbook Name</label>
              <input
                type="text"
                required
                value={newPlaybook.name}
                onChange={(e) => setNewPlaybook({...newPlaybook, name: e.target.value})}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan"
                placeholder="Restart failing service"
              />
            </div>
            
            <div>
              <label className="block text-dark-text-secondary text-sm mb-2">Trigger Condition</label>
              <input
                type="text"
                required
                value={newPlaybook.triggerCondition}
                onChange={(e) => setNewPlaybook({...newPlaybook, triggerCondition: e.target.value})}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan"
                placeholder="CPU usage > 85% for 5 minutes"
              />
            </div>
            
            <div>
              <label className="block text-dark-text-secondary text-sm mb-2">Remediation Script</label>
              <textarea
                required
                rows={4}
                value={newPlaybook.script}
                onChange={(e) => setNewPlaybook({...newPlaybook, script: e.target.value})}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:border-cyan font-mono text-sm"
                placeholder="kubectl rollout restart deployment/api-service"
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-cyan/20 text-cyan border border-cyan/30 rounded-lg hover:bg-cyan/30 transition-colors"
              >
                {editingPlaybook ? 'Update Playbook' : 'Create Playbook'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false)
                  setEditingPlaybook(null)
                  setNewPlaybook({ name: '', triggerCondition: '', script: '' })
                }}
                className="px-4 py-2 text-dark-text-secondary border border-dark-border rounded-lg hover:text-dark-text-primary hover:border-dark-text-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Playbooks List */}
      <div className="space-y-4">
        {playbooks.map(playbook => (
          <Card key={playbook.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <Zap className="w-6 h-6 text-cyan" />
                  <div>
                    <h3 className="text-dark-text-primary font-medium">{playbook.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded text-xs ${
                        playbook.status === 'active' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}>
                        {playbook.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-dark-text-secondary text-sm">Trigger:</span>
                    <p className="text-dark-text-primary">{playbook.triggerCondition}</p>
                  </div>
                  
                  <div>
                    <span className="text-dark-text-secondary text-sm">Script:</span>
                    <pre className="text-dark-text-primary bg-dark-surface border border-dark-border rounded p-3 font-mono text-sm mt-1 overflow-x-auto">
{playbook.script}
                    </pre>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-dark-text-secondary">Executions:</span>
                      <span className="text-dark-text-primary ml-2 font-medium">{playbook.executions}</span>
                    </div>
                    <div>
                      <span className="text-dark-text-secondary">Success Rate:</span>
                      <span className="text-dark-text-primary ml-2 font-medium">{Math.round(playbook.successRate)}%</span>
                    </div>
                    <div>
                      <span className="text-dark-text-secondary">Last Run:</span>
                      <span className="text-dark-text-primary ml-2 font-medium">
                        {playbook.lastRun ? new Date(playbook.lastRun).toLocaleString() : 'Never'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => runPlaybook(playbook.id)}
                  className="p-2 bg-cyan/20 text-cyan border border-cyan/30 rounded hover:bg-cyan/30 transition-colors"
                  title="Run Playbook"
                >
                  <Play className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => handleEditPlaybook(playbook)}
                  className="p-2 text-dark-text-secondary border border-dark-border rounded hover:text-dark-text-primary hover:border-dark-text-secondary transition-colors"
                  title="Edit Playbook"
                >
                  <Edit className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => togglePlaybookStatus(playbook.id)}
                  className={`p-2 rounded border transition-colors ${
                    playbook.status === 'active'
                      ? 'text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/20'
                      : 'text-green-400 border-green-500/30 hover:bg-green-500/20'
                  }`}
                  title={playbook.status === 'active' ? 'Pause' : 'Activate'}
                >
                  {playbook.status === 'active' ? <Clock className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                </button>
                
                <button
                  onClick={() => deletePlaybook(playbook.id)}
                  className="p-2 text-red-400 border border-red-500/30 rounded hover:bg-red-500/20 transition-colors"
                  title="Delete Playbook"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-cyan mb-1">{playbooks.length}</h3>
          <p className="text-dark-text-secondary">Total Playbooks</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-1">
            {playbooks.filter(pb => pb.status === 'active').length}
          </h3>
          <p className="text-dark-text-secondary">Active</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-yellow-400 mb-1">
            {playbooks.reduce((sum, pb) => sum + pb.executions, 0)}
          </h3>
          <p className="text-dark-text-secondary">Total Executions</p>
        </Card>
        
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-purple-400 mb-1">
            {Math.round(playbooks.reduce((sum, pb) => sum + pb.successRate, 0) / playbooks.length) || 0}%
          </h3>
          <p className="text-dark-text-secondary">Avg Success Rate</p>
        </Card>
      </div>
    </div>
  )
}

export default Playbooks