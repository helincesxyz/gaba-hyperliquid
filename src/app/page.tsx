'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useState } from 'react'
import { WalletPortfolioCard } from './components/WalletPortfolioCard'
import { FullPageLoader } from './components/LoadingSpinner'

export default function Home() {
  const { ready, authenticated, login, logout, user } = usePrivy()

  // Prevent hydration mismatch by not rendering until ready
  if (!ready) {
    return <FullPageLoader />
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-white">
              GABA
            </h1>
            <p className="text-gray-400 text-lg">
              Multi-wallet portfolio manager for Hyperliquid & Hyperlend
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
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">
            GABA
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg border border-gray-700">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-white text-sm font-medium">Hyperliquid Testnet</span>
            </div>
            <span className="text-gray-400 text-sm">
              {user?.email?.address || user?.wallet?.address}
            </span>
            <button
              onClick={logout}
              className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors border border-gray-700"
            >
              Disconnect
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              Positions
            </h2>
            <p className="text-gray-400">
              View your trading and lending positions across connected wallets
            </p>
          </div>
          
          <button
            onClick={login}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Wallet
          </button>
        </div>

        <div className="space-y-4">
          <WalletPortfolioCard />
        </div>
      </main>
    </div>
  )
}
