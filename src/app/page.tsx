'use client'

import { usePrivy } from '@privy-io/react-auth'
import { WalletCard } from './components/WalletCard'

export default function Home() {
  const { ready, authenticated, login, logout, user } = usePrivy()

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              GABA Hyperliquid
            </h1>
            <p className="text-gray-400 text-lg">
              Multi-wallet portfolio manager for Hyperliquid
            </p>
          </div>
          
          <button
            onClick={login}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Connect Wallet
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          GABA Hyperliquid
        </h1>
        
        <div className="flex items-center gap-4">
          <span className="text-gray-400">
            {user?.email?.address || user?.wallet?.address}
          </span>
          <button
            onClick={logout}
            className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Disconnect
          </button>
        </div>
      </header>

      <main className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h2 className="text-xl font-semibold mb-4">Portfolio Overview</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Total Value</p>
                  <p className="text-2xl font-bold">$0.00</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">24h PnL</p>
                  <p className="text-2xl font-bold text-gray-500">$0.00</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h2 className="text-xl font-semibold mb-4">Positions</h2>
              <div className="text-center py-8 text-gray-500">
                No positions found. Connect a wallet to view your portfolio.
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <WalletCard />
          </div>
        </div>
      </main>
    </div>
  )
}
