import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import { WalletProvider } from './contexts/WalletContext'
import { AttackDetectionProvider } from './contexts/AttackDetectionContext'

function App() {
  return (
    <WalletProvider>
      <AttackDetectionProvider>
        <div className="min-h-screen bg-f1-dark text-white">
          <Header />
          <main>
            <Dashboard />
          </main>
        </div>
      </AttackDetectionProvider>
    </WalletProvider>
  )
}

export default App

