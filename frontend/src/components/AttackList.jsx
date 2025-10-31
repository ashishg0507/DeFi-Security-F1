import { AlertTriangle, Clock, TrendingDown } from 'lucide-react'

const AttackList = ({ attacks }) => {
  const getAttackIcon = (type) => {
    switch (type) {
      case 'front-running':
        return <TrendingDown className="w-5 h-5 text-yellow-400" />
      case 'sandwich':
        return <AlertTriangle className="w-5 h-5 text-orange-400" />
      default:
        return <AlertTriangle className="w-5 h-5 text-red-400" />
    }
  }

  const getAttackColor = (type) => {
    switch (type) {
      case 'front-running':
        return 'border-yellow-400 bg-yellow-400/10'
      case 'sandwich':
        return 'border-orange-400 bg-orange-400/10'
      default:
        return 'border-red-400 bg-red-400/10'
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString()
  }

  const formatAddress = (address) => {
    if (!address) return 'N/A'
    return `${address.slice(0, 8)}...${address.slice(-6)}`
  }

  return (
    <div className="bg-f1-black rounded-lg p-6 border-2 border-f1-red">
      <h2 className="text-xl font-f1 font-bold text-f1-red mb-4">
        🚨 Detected Attacks
      </h2>
      
      {attacks.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <AlertTriangle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No attacks detected</p>
          <p className="text-xs mt-2">Monitoring mempool for suspicious activity...</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {attacks.map((attack) => (
            <div
              key={attack.id}
              className={`border-2 rounded-lg p-4 ${getAttackColor(attack.type)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getAttackIcon(attack.type)}
                  <span className="font-f1 font-bold uppercase text-sm">
                    {attack.type}
                  </span>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  attack.severity === 'high' ? 'bg-red-500' : 'bg-orange-500'
                }`}>
                  {attack.severity.toUpperCase()}
                </span>
              </div>
              
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-2 text-gray-300">
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(attack.timestamp)}</span>
                </div>
                <div className="text-gray-400">
                  From: <span className="font-mono">{formatAddress(attack.transaction?.from)}</span>
                </div>
                <div className="text-gray-400">
                  Hash: <span className="font-mono">{formatAddress(attack.transaction?.hash)}</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-700">
                  <span className="text-gray-400">Estimated Loss:</span>
                  <span className="text-red-400 font-bold">
                    ${attack.estimatedLoss.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AttackList

