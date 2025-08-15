'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useAccount } from 'wagmi'
import { WalletCard } from './components/WalletCard'
import { PortfolioOverview } from './components/PortfolioOverview'
import { PositionsList } from './components/PositionsList'
import { StatsCard } from './components/StatsCard'
import { Footer } from './components/Footer'
import { FullPageLoader } from './components/LoadingSpinner'

export default function Home() {
  const { ready, authenticated, login, logout, user } = usePrivy()
  const { address } = useAccount()

  if (!ready) {
    return <FullPageLoader />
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
            <PortfolioOverview address={address} />
            <PositionsList address={address} />
          </div>

          <div className="space-y-6">
            <WalletCard />
            <StatsCard address={address} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
