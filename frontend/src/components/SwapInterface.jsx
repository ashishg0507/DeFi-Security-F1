import { useState, useEffect } from 'react'
import { useWallet } from '../contexts/WalletContext'
import { ArrowDownUp, Shield, Zap } from 'lucide-react'
import { ethers } from 'ethers'
import axios from 'axios'

const SwapInterface = ({ onTransactionChange }) => {
  const { account, isConnected, provider } = useWallet()
  const [amountIn, setAmountIn] = useState('')
  const [amountOut, setAmountOut] = useState('')
  const [slippage, setSlippage] = useState(3)
  const [useFlashbots, setUseFlashbots] = useState(false)
  const [loading, setLoading] = useState(false)

  // Mock contract address - replace with actual deployed contract
  const CONTRACT_ADDRESS = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb'

  const calculateOutput = async () => {
    if (!amountIn || parseFloat(amountIn) <= 0) {
      setAmountOut('')
      return
    }

    try {
      // Simulate quote calculation
      // In production, call contract's getQuote function
      const input = parseFloat(amountIn)
      const estimatedOutput = input * 2.0 // Simplified calculation
      const minOutput = estimatedOutput * (1 - slippage / 100)
      
      setAmountOut(estimatedOutput.toFixed(6))
    } catch (error) {
      console.error('Error calculating output:', error)
    }
  }

  useEffect(() => {
    calculateOutput()
    // Update transaction data for simulation mode
    if (onTransactionChange) {
      onTransactionChange({
        amountIn,
        amountOut,
        slippage,
        useFlashbots
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amountIn, slippage, useFlashbots])

  const handleSwap = async () => {
    if (!isConnected || !provider) {
      alert('Please connect your wallet')
      return
    }

    if (!amountIn || parseFloat(amountIn) <= 0) {
      alert('Please enter a valid amount')
      return
    }

    setLoading(true)
    
    try {
      // Pre-analyze via backend
      const analysis = await axios.post('http://localhost:5000/api/analyze-transaction', {
        transaction: {
          amountIn: parseFloat(amountIn),
          to: CONTRACT_ADDRESS,
          gasPrice: 150_000_000_000, // mock for analysis
          value: 0
        }
      })

      const riskLevel = analysis?.data?.riskLevel || 'low'
      const adviseFlashbots = (analysis?.data?.attackTypes || []).length > 0

      if (useFlashbots || adviseFlashbots) {
        // Submit via backend Flashbots proxy (simulated if no PK configured)
        const res = await axios.post('http://localhost:5000/api/flashbots/send', {
          tx: {
            to: CONTRACT_ADDRESS,
            data: '0x',
            value: 0
          }
        })
        const info = res.data?.simulated ? ' (simulated)' : ''
        alert(`🚀 Sent via Flashbots${info}. ${riskLevel.toUpperCase()} risk mitigated.`)
      } else {
        alert('⚠️ Using public mempool - risk of front-running! Consider enabling Flashbots.')
      }

      // Simulate on-chain success UX
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('✅ Swap executed successfully!')
      setAmountIn('')
      setAmountOut('')
    } catch (error) {
      console.error('Swap error:', error)
      alert('❌ Swap failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-f1-black rounded-lg p-6 border-2 border-f1-red">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-f1 font-bold text-f1-red">🏎️ Swap Interface</h2>
        <div className="flex items-center space-x-2 text-yellow-400">
          <Shield className="w-5 h-5" />
          <span className="text-sm font-f1">Protected</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Input */}
        <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
          <label className="text-sm text-gray-400 mb-2 block">From</label>
          <div className="flex items-center justify-between">
            <input
              type="number"
              value={amountIn}
              onChange={(e) => setAmountIn(e.target.value)}
              placeholder="0.0"
              className="bg-transparent text-white text-2xl font-f1 w-full outline-none"
              disabled={!isConnected || loading}
            />
            <div className="ml-4 px-3 py-1 bg-f1-red rounded-lg">
              <span className="font-f1 font-bold">FTA</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">Balance: --</p>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <div className="bg-f1-dark rounded-full p-2 border border-f1-red">
            <ArrowDownUp className="w-5 h-5 text-f1-red" />
          </div>
        </div>

        {/* Output */}
        <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
          <label className="text-sm text-gray-400 mb-2 block">To</label>
          <div className="flex items-center justify-between">
            <input
              type="text"
              value={amountOut || '0.0'}
              readOnly
              className="bg-transparent text-white text-2xl font-f1 w-full outline-none opacity-70"
            />
            <div className="ml-4 px-3 py-1 bg-f1-red rounded-lg">
              <span className="font-f1 font-bold">FTB</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">Min: {amountOut ? (parseFloat(amountOut) * (1 - slippage / 100)).toFixed(6) : '0.0'} (with slippage)</p>
        </div>

        {/* Slippage */}
        <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
          <label className="text-sm text-gray-400 mb-2 block">Slippage Tolerance</label>
          <div className="flex items-center space-x-2">
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={slippage}
              onChange={(e) => setSlippage(parseFloat(e.target.value))}
              className="flex-1"
            />
            <span className="text-white font-f1 w-16 text-right">{slippage}%</span>
          </div>
        </div>

        {/* Flashbots Option */}
        <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={useFlashbots}
              onChange={(e) => setUseFlashbots(e.target.checked)}
              className="w-5 h-5 accent-f1-red"
            />
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <div>
                <span className="text-white font-f1 font-bold">Use Flashbots (Private Relay)</span>
                <p className="text-xs text-gray-400">Protect against front-running attacks</p>
              </div>
            </div>
          </label>
        </div>

        {/* Swap Button */}
        <button
          onClick={handleSwap}
          disabled={!isConnected || loading || !amountIn || parseFloat(amountIn) <= 0}
          className={`w-full py-4 rounded-lg font-f1 font-bold text-lg transition-all ${
            isConnected && !loading && amountIn && parseFloat(amountIn) > 0
              ? 'bg-f1-red hover:bg-red-700 glow-red cursor-pointer'
              : 'bg-f1-gray cursor-not-allowed opacity-50'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Processing...</span>
            </span>
          ) : !isConnected ? (
            'Connect Wallet to Swap'
          ) : (
            '🚀 Execute Swap'
          )}
        </button>

        {useFlashbots && (
          <div className="bg-green-500/20 border border-green-500 rounded-lg p-3">
            <p className="text-sm text-green-400 flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Transaction will be sent via Flashbots private relay</span>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SwapInterface

