'use client'

import { useState, useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { ChevronDownIcon, ChevronRightIcon, TrashIcon } from '@heroicons/react/24/outline'
import { PerpsTab } from './PerpsTab'
import { LendingTab } from './LendingTab'
import { useHyperliquid } from '../hooks/useHyperliquid'

interface WalletCardProps {
  address: string
  walletName: string
  onRemove?: () => void
  showRemove?: boolean
}

function SingleWalletCard({ address, walletName, onRemove, showRemove }: WalletCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState<'perps' | 'lending'>('perps')
  
  const { 
    accountValue, 
    totalPnL, 
    isLoading 
  } = useHyperliquid(address)

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatPnL = (value: number) => {
    const isPositive = value >= 0
    const formatted = formatCurrency(Math.abs(value))
    return {
      formatted: `${isPositive ? '+' : '-'}${formatted}`,
      isPositive,
      className: isPositive ? 'text-green-400' : 'text-red-400'
    }
  }

  const pnlDisplay = formatPnL(totalPnL)

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      {/* Wallet Card Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-gray-750 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {isExpanded ? (
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
              )}
              <div>
                <h3 className="text-white font-semibold">{walletName}</h3>
                <p className="text-gray-400 text-sm">{formatAddress(address)}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-white font-semibold text-lg">
                {isLoading ? '...' : formatCurrency(accountValue)}
              </div>
              <div className={`text-sm font-medium ${pnlDisplay.className}`}>
                {isLoading ? '...' : pnlDisplay.formatted}
              </div>
            </div>
            
            {showRemove && onRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onRemove()
                }}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                title="Remove wallet"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="border-t border-gray-700">
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => setActiveTab('perps')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'perps'
                  ? 'text-white border-b-2 border-blue-500 bg-gray-750'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Perps
            </button>
            <button
              onClick={() => setActiveTab('lending')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'lending'
                  ? 'text-white border-b-2 border-blue-500 bg-gray-750'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Lending
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'perps' && <PerpsTab address={address} />}
            {activeTab === 'lending' && <LendingTab address={address} />}
          </div>
        </div>
      )}
    </div>
  )
}

export function WalletPortfolioCard() {
  const { user, unlinkWallet } = usePrivy()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400">No user data available</p>
      </div>
    )
  }

  // Get all connected wallets from Privy
  const wallets = user?.linkedAccounts?.filter(account => 
    account.type === 'wallet' || account.type === 'smart_wallet'
  ) || []

  if (wallets.length === 0) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400">No wallets connected</p>
      </div>
    )
  }

  const handleRemoveWallet = async (walletAddress: string) => {
    try {
      await unlinkWallet(walletAddress)
    } catch (error) {
      console.error('Failed to remove wallet:', error)
    }
  }

  return (
    <div className="space-y-4">
      {wallets.map((wallet, index) => (
        <SingleWalletCard
          key={wallet.address}
          address={wallet.address}
          walletName={`Wallet ${index + 1}`}
          onRemove={wallets.length > 1 ? () => handleRemoveWallet(wallet.address) : undefined}
          showRemove={wallets.length > 1}
        />
      ))}
    </div>
  )
}