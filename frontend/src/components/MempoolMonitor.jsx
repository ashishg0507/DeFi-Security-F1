import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Activity, TrendingUp } from 'lucide-react'

const MempoolMonitor = () => {
  const [mempoolData, setMempoolData] = useState([])
  const [transactionCount, setTransactionCount] = useState(0)

  useEffect(() => {
    // Simulate mempool data
    const interval = setInterval(() => {
      const newData = Array.from({ length: 20 }, (_, i) => ({
        time: i * 5,
        transactions: Math.floor(Math.random() * 100) + 50,
        suspicious: Math.floor(Math.random() * 10),
        gasPrice: Math.floor(Math.random() * 200) + 50
      }))
      
      setMempoolData(newData)
      setTransactionCount(Math.floor(Math.random() * 1000) + 500)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const recentData = mempoolData.slice(-10)

  return (
    <div className="bg-f1-black rounded-lg p-6 border-2 border-f1-red">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Activity className="w-6 h-6 text-f1-red" />
          <h2 className="text-2xl font-f1 font-bold text-f1-red">Mempool Monitor</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Pending Transactions</p>
          <p className="text-2xl font-f1 font-bold text-yellow-400">{transactionCount}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Transaction Volume Chart */}
        <div>
          <h3 className="text-sm text-gray-400 mb-3 font-f1">Transaction Volume (Last 100 seconds)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={recentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#38383F" />
              <XAxis 
                dataKey="time" 
                stroke="#E10600"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#E10600"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#15151E', border: '1px solid #E10600' }}
                labelStyle={{ color: '#E10600' }}
              />
              <Line 
                type="monotone" 
                dataKey="transactions" 
                stroke="#E10600" 
                strokeWidth={2}
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="suspicious" 
                stroke="#FFD700" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center space-x-4 mt-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-f1-red"></div>
              <span className="text-xs text-gray-400">Total TX</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400"></div>
              <span className="text-xs text-gray-400">Suspicious</span>
            </div>
          </div>
        </div>

        {/* Gas Price Chart */}
        <div>
          <h3 className="text-sm text-gray-400 mb-3 font-f1">Gas Price Trend</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={recentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#38383F" />
              <XAxis 
                dataKey="time" 
                stroke="#E10600"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#E10600"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#15151E', border: '1px solid #E10600' }}
                labelStyle={{ color: '#E10600' }}
              />
              <Bar dataKey="gasPrice" fill="#E10600" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-f1-gray">
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">Avg Gas</p>
            <p className="text-lg font-f1 font-bold text-f1-red">
              {recentData.length > 0 
                ? Math.round(recentData.reduce((sum, d) => sum + d.gasPrice, 0) / recentData.length)
                : '--'
              } Gwei
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">High Priority</p>
            <p className="text-lg font-f1 font-bold text-yellow-400">
              {recentData.length > 0
                ? recentData.filter(d => d.gasPrice > 150).length
                : '--'
              }
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">Risk Level</p>
            <p className="text-lg font-f1 font-bold text-orange-400">
              {transactionCount > 800 ? 'HIGH' : transactionCount > 500 ? 'MEDIUM' : 'LOW'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MempoolMonitor

