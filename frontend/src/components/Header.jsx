import { useWallet } from '../contexts/WalletContext'
import { Zap, Shield, Activity } from 'lucide-react'

const Header = () => {
  const { account, isConnected, connectWallet, disconnectWallet } = useWallet()

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <header className="bg-f1-black border-b-2 border-f1-red">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-f1-red rounded-full flex items-center justify-center glow-red">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-f1-red font-f1">
                  DeFi Security <span className="text-yellow-400">F1</span>
                </h1>
                <p className="text-xs text-gray-400">Real-time Attack Detection</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-yellow-400">
              <Activity className="w-5 h-5 animate-pulse" />
              <span className="font-f1 font-bold">LIVE</span>
            </div>
            
            {isConnected ? (
              <div className="flex items-center space-x-4">
                <div className="bg-f1-gray px-4 py-2 rounded-lg">
                  <span className="text-sm font-f1">{formatAddress(account)}</span>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-f1 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="bg-f1-red hover:bg-red-700 px-6 py-2 rounded-lg font-f1 font-bold transition-colors glow-red flex items-center space-x-2"
              >
                <Zap className="w-5 h-5" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

