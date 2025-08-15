'use client'

import { useState } from 'react'
import { useAccount, useSwitchChain } from 'wagmi'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { hyperliquidTestnet, hyperlendTestnet } from '../config/chains'

const networks = [
  {
    ...hyperliquidTestnet,
    icon: '🔸',
    description: 'Trading perpetuals and spot'
  },
  {
    ...hyperlendTestnet,
    icon: '💸',
    description: 'Lending and borrowing'
  }
]

export function NetworkSwitcher() {
  const { chain } = useAccount()
  const { switchChain } = useSwitchChain()
  const [isOpen, setIsOpen] = useState(false)

  const currentNetwork = networks.find(network => network.id === chain?.id) || networks[0]

  const handleNetworkSwitch = async (networkId: number) => {
    try {
      await switchChain({ chainId: networkId })
      setIsOpen(false)
    } catch (error) {
      console.error('Failed to switch network:', error)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors border border-gray-700"
      >
        <span className="text-lg">{currentNetwork.icon}</span>
        <div className="text-left">
          <div className="text-sm font-medium">{currentNetwork.name}</div>
          <div className="text-xs text-gray-400">{currentNetwork.description}</div>
        </div>
        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full min-w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
          {networks.map((network) => (
            <button
              key={network.id}
              onClick={() => handleNetworkSwitch(network.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                network.id === chain?.id ? 'bg-gray-700' : ''
              }`}
            >
              <span className="text-lg">{network.icon}</span>
              <div className="flex-1">
                <div className="text-white font-medium">{network.name}</div>
                <div className="text-gray-400 text-sm">{network.description}</div>
                <div className="text-gray-500 text-xs">Chain ID: {network.id}</div>
              </div>
              {network.id === chain?.id && (
                <div className="w-2 h-2 bg-green-400 rounded-full" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}