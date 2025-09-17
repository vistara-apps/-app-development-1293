import React from 'react'

function Card({ children, className = '', elevated = false }) {
  return (
    <div className={`
      bg-dark-surface-elevated rounded-lg border border-dark-border p-6
      ${elevated ? 'shadow-lg shadow-cyan/10' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

export default Card