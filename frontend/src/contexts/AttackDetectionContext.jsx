import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const AttackDetectionContext = createContext()

export const useAttackDetection = () => {
  const context = useContext(AttackDetectionContext)
  if (!context) {
    throw new Error('useAttackDetection must be used within AttackDetectionProvider')
  }
  return context
}

export const AttackDetectionProvider = ({ children }) => {
  const [attacks, setAttacks] = useState([])
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [stats, setStats] = useState({
    totalDetected: 0,
    frontRunning: 0,
    sandwich: 0,
    totalValueAtRisk: 0
  })

  const detectFrontRunning = useCallback((transaction) => {
    // Pattern: High gas price transaction following a pending swap
    const suspiciousPatterns = [
      transaction.gasPrice > 100000000000, // Very high gas
      transaction.to && transaction.to.toLowerCase().includes('swap'),
      transaction.value > 0
    ]
    
    return suspiciousPatterns.filter(Boolean).length >= 2
  }, [])

  const detectSandwich = useCallback((tx1, tx2) => {
    // Pattern: Two transactions sandwiching a user's swap
    if (!tx1 || !tx2) return false
    
    const samePair = tx1.to === tx2.to
    const closeTiming = Math.abs(tx2.timestamp - tx1.timestamp) < 30000 // 30 seconds
    const oppositeDirection = tx1.input !== tx2.input
    
    return samePair && closeTiming && oppositeDirection
  }, [])

  const analyzeTransaction = useCallback((transaction) => {
    const attackTypes = []
    
    if (detectFrontRunning(transaction)) {
      attackTypes.push('front-running')
    }
    
    return attackTypes
  }, [detectFrontRunning])

  const startMonitoring = useCallback(async () => {
    setIsMonitoring(true)
    
    // Simulate real-time monitoring
    // In production, this would connect to mempool monitoring service
    const interval = setInterval(async () => {
      try {
        // Simulate attack detection
        const mockTransaction = {
          hash: `0x${Math.random().toString(16).substr(2, 64)}`,
          from: `0x${Math.random().toString(16).substr(2, 40)}`,
          to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
          value: Math.random() * 10,
          gasPrice: Math.random() * 200000000000,
          timestamp: Date.now()
        }
        
        const attackTypes = analyzeTransaction(mockTransaction)
        
        if (attackTypes.length > 0 && Math.random() > 0.7) { // 30% chance of attack
          const attack = {
            id: Date.now(),
            type: attackTypes[0],
            transaction: mockTransaction,
            timestamp: new Date().toISOString(),
            severity: attackTypes[0] === 'front-running' ? 'high' : 'medium',
            estimatedLoss: Math.random() * 1000
          }
          
          setAttacks(prev => [attack, ...prev].slice(0, 50)) // Keep last 50
          setStats(prev => ({
            totalDetected: prev.totalDetected + 1,
            frontRunning: prev.frontRunning + (attackTypes.includes('front-running') ? 1 : 0),
            sandwich: prev.sandwich + (attackTypes.includes('sandwich') ? 1 : 0),
            totalValueAtRisk: prev.totalValueAtRisk + attack.estimatedLoss
          }))
        }
      } catch (error) {
        console.error('Monitoring error:', error)
      }
    }, 5000) // Check every 5 seconds

    return () => {
      clearInterval(interval)
      setIsMonitoring(false)
    }
  }, [analyzeTransaction])

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false)
  }, [])

  const clearAttacks = useCallback(() => {
    setAttacks([])
    setStats({
      totalDetected: 0,
      frontRunning: 0,
      sandwich: 0,
      totalValueAtRisk: 0
    })
  }, [])

  useEffect(() => {
    let cleanup
    if (isMonitoring) {
      startMonitoring().then(cleanupFn => {
        cleanup = cleanupFn
      })
    }
    
    return () => {
      if (cleanup) cleanup()
    }
  }, [isMonitoring, startMonitoring])

  const value = {
    attacks,
    isMonitoring,
    stats,
    startMonitoring,
    stopMonitoring,
    clearAttacks
  }

  return (
    <AttackDetectionContext.Provider value={value}>
      {children}
    </AttackDetectionContext.Provider>
  )
}

