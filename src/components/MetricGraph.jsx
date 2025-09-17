import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts'

function MetricGraph({ data, type = 'line', title, color = '#00ffff' }) {
  const Chart = type === 'line' ? LineChart : BarChart
  const DataComponent = type === 'line' ? Line : Bar

  return (
    <div className="h-64">
      <h3 className="text-dark-text-primary font-medium mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <Chart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="time" 
            stroke="#64748b"
            fontSize={12}
          />
          <YAxis 
            stroke="#64748b"
            fontSize={12}
          />
          <DataComponent 
            dataKey="value" 
            stroke={color}
            fill={color}
            strokeWidth={2}
            dot={{ fill: color, strokeWidth: 2, r: 4 }}
          />
        </Chart>
      </ResponsiveContainer>
    </div>
  )
}

export default MetricGraph