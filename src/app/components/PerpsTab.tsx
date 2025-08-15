'use client'

import { useState } from 'react'
import { useHyperliquid } from '../hooks/useHyperliquid'
import { EmbeddedHyperliquid } from './EmbeddedHyperliquid'

interface PerpsTabProps {
  address: string
}

export function PerpsTab({ address }: PerpsTabProps) {
  const { portfolioData, isLoading } = useHyperliquid(address)
  const [showEmbeddedApp, setShowEmbeddedApp] = useState(false)

  const formatCurrency = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)
  }

  const formatPnL = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    const isPositive = num >= 0
    return {
      formatted: formatCurrency(Math.abs(num)),
      isPositive,
      className: isPositive ? 'text-green-400' : 'text-red-400'
    }
  }

  const formatPercentage = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    const isPositive = num >= 0
    return {
      formatted: `${isPositive ? '+' : ''}${num.toFixed(2)}%`,
      isPositive,
      className: isPositive ? 'text-green-400' : 'text-red-400'
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-gray-400">Loading positions...</div>
      </div>
    )
  }

  const positions = portfolioData?.clearinghouseState?.assetPositions || []

  if (positions.length === 0) {
    return (
      <>
        <div className="text-center py-8">
          <div className="text-gray-400 mb-4">No open positions</div>
          <div className="text-gray-500 text-sm mb-6">Your perpetual positions will appear here</div>
          <button
            onClick={() => setShowEmbeddedApp(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Start Trading on Hyperliquid
          </button>
        </div>
        
        {showEmbeddedApp && (
          <EmbeddedHyperliquid onClose={() => setShowEmbeddedApp(false)} />
        )}
      </>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {/* Trade button */}
        <div className="flex justify-between items-center">
          <h4 className="text-white font-medium">Open Positions</h4>
          <button
            onClick={() => setShowEmbeddedApp(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Trade on Hyperliquid
          </button>
        </div>
        
        <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-3 px-4 text-gray-300 font-medium text-sm">Coin</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">Size</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">Value</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">Entry</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">Mark</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">PnL</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">ROE</th>
              <th className="text-right py-3 px-4 text-gray-300 font-medium text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position: any, index: number) => {
              const pnl = formatPnL(position.unrealizedPnl || '0')
              const roe = formatPercentage(position.returnOnEquity || '0')
              const isEven = index % 2 === 0
              
              return (
                <tr 
                  key={position.coin} 
                  className={`border-b border-gray-800 ${isEven ? 'bg-gray-800' : 'bg-gray-850'}`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs text-white">
                        {position.coin.charAt(0)}
                      </div>
                      <span className="text-white font-medium">{position.coin}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-white">
                    {parseFloat(position.szi || '0').toFixed(4)}
                  </td>
                  <td className="py-4 px-4 text-right text-white">
                    {formatCurrency(position.positionValue || '0')}
                  </td>
                  <td className="py-4 px-4 text-right text-gray-300">
                    {formatCurrency(position.entryPx || '0')}
                  </td>
                  <td className="py-4 px-4 text-right text-gray-300">
                    -
                  </td>
                  <td className={`py-4 px-4 text-right font-medium ${pnl.className}`}>
                    {pnl.formatted}
                  </td>
                  <td className={`py-4 px-4 text-right font-medium ${roe.className}`}>
                    {roe.formatted}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
                      Manage
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      </div>
      
      {showEmbeddedApp && (
        <EmbeddedHyperliquid onClose={() => setShowEmbeddedApp(false)} />
      )}
    </>
  )
}