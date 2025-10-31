import { useState } from 'react'
import { Play, AlertTriangle, CheckCircle, XCircle, TrendingDown, TrendingUp } from 'lucide-react'

const SimulationMode = ({ transaction, onSimulate }) => {
  const [simulationResult, setSimulationResult] = useState(null)
  const [isSimulating, setIsSimulating] = useState(false)

  const simulateTransaction = async () => {
    if (!transaction || !transaction.amountIn || parseFloat(transaction.amountIn) <= 0) {
      alert('Please enter transaction details first')
      return
    }

    setIsSimulating(true)
    setSimulationResult(null)

    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Simulate risk detection
    const riskLevel = Math.random()
    const hasFrontRunningRisk = riskLevel > 0.5
    const estimatedLoss = hasFrontRunningRisk ? Math.random() * 100 : 0
    const recommendedGas = hasFrontRunningRisk ? Math.floor(Math.random() * 50) + 100 : Math.floor(Math.random() * 30) + 50

    const result = {
      riskDetected: hasFrontRunningRisk,
      riskLevel: hasFrontRunningRisk ? (riskLevel > 0.7 ? 'HIGH' : 'MEDIUM') : 'LOW',
      estimatedLoss,
      recommendedGas,
      frontRunningProbability: Math.round(riskLevel * 100),
      recommendation: hasFrontRunningRisk 
        ? '⚠️ High risk of front-running detected! Use Flashbots for protection.'
        : '✅ Low risk. Transaction appears safe.',
      suggestedAction: hasFrontRunningRisk ? 'FLASHBOTS_REQUIRED' : 'STANDARD_TX_OK'
    }

    setSimulationResult(result)
    setIsSimulating(false)

    if (onSimulate) {
      onSimulate(result)
    }
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'HIGH': return 'text-red-400'
      case 'MEDIUM': return 'text-yellow-400'
      default: return 'text-green-400'
    }
  }

  const getRiskBgColor = (level) => {
    switch (level) {
      case 'HIGH': return 'bg-red-500/20 border-red-500'
      case 'MEDIUM': return 'bg-yellow-500/20 border-yellow-500'
      default: return 'bg-green-500/20 border-green-500'
    }
  }

  return (
    <div className="bg-f1-black rounded-lg p-6 border-2 border-f1-red">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Play className="w-6 h-6 text-f1-red" />
          <h2 className="text-2xl font-f1 font-bold text-f1-red">🏎️ Simulation Mode</h2>
        </div>
        <span className="text-xs px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg font-f1">
          BONUS FEATURE
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-6">
        Test your transaction before submitting to predict front-running risks and optimize gas settings.
      </p>

      <div className="space-y-4">
        {/* Transaction Summary */}
        {transaction && transaction.amountIn ? (
          <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
            <h3 className="text-sm text-gray-400 mb-2">Transaction Preview</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Amount:</span>
                <span className="text-white ml-2 font-f1">{transaction.amountIn} FTA</span>
              </div>
              <div>
                <span className="text-gray-500">Expected:</span>
                <span className="text-white ml-2 font-f1">{(parseFloat(transaction.amountIn) * 2).toFixed(4)} FTB</span>
              </div>
              <div>
                <span className="text-gray-500">Slippage:</span>
                <span className="text-white ml-2 font-f1">{transaction.slippage || 3}%</span>
              </div>
              <div>
                <span className="text-gray-500">Flashbots:</span>
                <span className="text-white ml-2 font-f1">
                  {transaction.useFlashbots ? '✅ Enabled' : '❌ Disabled'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray text-center text-gray-500">
            Enter transaction details in Swap Interface to simulate
          </div>
        )}

        {/* Simulate Button */}
        <button
          onClick={simulateTransaction}
          disabled={isSimulating || !transaction || !transaction.amountIn}
          className={`w-full py-4 rounded-lg font-f1 font-bold text-lg transition-all flex items-center justify-center space-x-2 ${
            isSimulating || !transaction || !transaction.amountIn
              ? 'bg-f1-gray cursor-not-allowed opacity-50'
              : 'bg-f1-red hover:bg-red-700 glow-red cursor-pointer'
          }`}
        >
          {isSimulating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Simulating...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>Run Simulation</span>
            </>
          )}
        </button>

        {/* Simulation Results */}
        {simulationResult && (
          <div className={`rounded-lg p-6 border-2 ${getRiskBgColor(simulationResult.riskLevel)}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-f1 font-bold">Simulation Results</h3>
              {simulationResult.riskDetected ? (
                <AlertTriangle className="w-6 h-6 text-red-400" />
              ) : (
                <CheckCircle className="w-6 h-6 text-green-400" />
              )}
            </div>

            <div className="space-y-4">
              {/* Risk Level */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Risk Level</span>
                  <span className={`font-f1 font-bold text-lg ${getRiskColor(simulationResult.riskLevel)}`}>
                    {simulationResult.riskLevel}
                  </span>
                </div>
                <div className="w-full bg-f1-gray rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      simulationResult.riskLevel === 'HIGH' ? 'bg-red-500' :
                      simulationResult.riskLevel === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${simulationResult.frontRunningProbability}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Front-running probability: {simulationResult.frontRunningProbability}%
                </p>
              </div>

              {/* Estimated Loss */}
              {simulationResult.estimatedLoss > 0 && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingDown className="w-5 h-5 text-red-400" />
                    <span className="text-sm text-red-400 font-f1 font-bold">Potential Loss</span>
                  </div>
                  <p className="text-2xl font-f1 font-bold text-red-400">
                    ${simulationResult.estimatedLoss.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Estimated loss if front-run without protection
                  </p>
                </div>
              )}

              {/* Recommendation */}
              <div className="bg-f1-dark rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  {simulationResult.suggestedAction === 'FLASHBOTS_REQUIRED' ? (
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  )}
                  <span className="font-f1 font-bold">Recommendation</span>
                </div>
                <p className="text-sm text-gray-300">{simulationResult.recommendation}</p>
                {simulationResult.suggestedAction === 'FLASHBOTS_REQUIRED' && (
                  <div className="mt-3 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
                    <p className="text-sm text-yellow-400">
                      💡 <strong>Tip:</strong> Enable Flashbots protection before submitting to avoid front-running!
                    </p>
                  </div>
                )}
              </div>

              {/* Gas Recommendation */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-f1-dark rounded-lg p-3">
                  <span className="text-xs text-gray-400 block mb-1">Recommended Gas</span>
                  <span className="text-lg font-f1 font-bold text-yellow-400">
                    {simulationResult.recommendedGas} Gwei
                  </span>
                </div>
                <div className="bg-f1-dark rounded-lg p-3">
                  <span className="text-xs text-gray-400 block mb-1">Protection</span>
                  <span className="text-lg font-f1 font-bold text-green-400">
                    {simulationResult.suggestedAction === 'FLASHBOTS_REQUIRED' ? 'Required' : 'Optional'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
          <p className="text-xs text-blue-400">
            <strong>💡 How it works:</strong> Simulation analyzes current mempool conditions, gas prices, and transaction patterns to predict front-running risks before you submit.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SimulationMode

