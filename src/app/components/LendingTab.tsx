'use client'

import { useState, useEffect } from 'react'
import HyperlendClient from '../services/hyperlend-client'
import { EmbeddedHyperlend } from './EmbeddedHyperlend'

interface LendingTabProps {
  address: string
}

interface Position {
  token: string
  name: string
  apr: number
  amount: number
  logo?: string
}

export function LendingTab({ address }: LendingTabProps) {
  const [positions, setPositions] = useState<{
    supplied: Position[]
    borrowed: Position[]
  }>({
    supplied: [],
    borrowed: []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showEmbeddedApp, setShowEmbeddedApp] = useState(false)

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        setIsLoading(true)
        const hyperlendClient = new HyperlendClient()
        const userPositions = await hyperlendClient.getUserPositions(address)
        setPositions(userPositions)
        setError(null)
      } catch (err) {
        console.error('Error fetching lending positions:', err)
        setError('Failed to load lending positions')
      } finally {
        setIsLoading(false)
      }
    }

    if (address) {
      fetchPositions()
    }
  }, [address])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatAPR = (apr: number) => {
    return `${apr.toFixed(1)}%`
  }

  const getTokenIcon = (token: string) => {
    // Return a simple colored circle with the token symbol
    const colors: Record<string, string> = {
      'USDC': 'bg-blue-500',
      'ETH': 'bg-purple-500',
      'BTC': 'bg-orange-500',
      'USDT': 'bg-green-500',
    }
    
    return (
      <div className={`w-8 h-8 ${colors[token] || 'bg-gray-500'} rounded-full flex items-center justify-center text-white text-xs font-semibold`}>
        {token.charAt(0)}
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-gray-400">Loading lending positions...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-400 mb-2">{error}</div>
        <div className="text-gray-500 text-sm">Please try again later</div>
      </div>
    )
  }

  const hasPositions = positions.supplied.length > 0 || positions.borrowed.length > 0

  if (!hasPositions) {
    return (
      <>
        <div className="text-center py-8">
          <div className="text-gray-400 mb-4">No lending positions</div>
          <div className="text-gray-500 text-sm mb-6">Your Hyperlend positions will appear here</div>
          <button
            onClick={() => setShowEmbeddedApp(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Start Lending on Hyperlend
          </button>
        </div>
        
        {showEmbeddedApp && (
          <EmbeddedHyperlend onClose={() => setShowEmbeddedApp(false)} />
        )}
      </>
    )
  }

  return (
    <>
      <div className="space-y-6">
        {/* Lend button */}
        <div className="flex justify-between items-center">
          <h4 className="text-white font-medium">Your Positions</h4>
          <button
            onClick={() => setShowEmbeddedApp(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Lend on Hyperlend
          </button>
        </div>
      {/* Supplied Positions */}
      {positions.supplied.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            Supplied
          </h4>
          <div className="space-y-3">
            {positions.supplied.map((position) => (
              <div
                key={`supplied-${position.token}`}
                className="flex items-center justify-between p-4 bg-gray-750 rounded-lg border border-gray-700"
              >
                <div className="flex items-center gap-3">
                  {getTokenIcon(position.token)}
                  <div>
                    <div className="text-white font-medium">{position.token}</div>
                    <div className="text-gray-400 text-sm">{position.name}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-green-400 font-medium">{formatAPR(position.apr)} APR</div>
                    <div className="text-gray-300">{formatCurrency(position.amount)}</div>
                  </div>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    Supply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Borrowed Positions */}
      {positions.borrowed.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            Borrowed
          </h4>
          <div className="space-y-3">
            {positions.borrowed.map((position) => (
              <div
                key={`borrowed-${position.token}`}
                className="flex items-center justify-between p-4 bg-gray-750 rounded-lg border border-gray-700"
              >
                <div className="flex items-center gap-3">
                  {getTokenIcon(position.token)}
                  <div>
                    <div className="text-white font-medium">{position.token}</div>
                    <div className="text-gray-400 text-sm">{position.name}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-red-400 font-medium">{formatAPR(position.apr)} APR</div>
                    <div className="text-gray-300">{formatCurrency(position.amount)}</div>
                  </div>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    Borrow
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
      
      {showEmbeddedApp && (
        <EmbeddedHyperlend onClose={() => setShowEmbeddedApp(false)} />
      )}
    </>
  )
}