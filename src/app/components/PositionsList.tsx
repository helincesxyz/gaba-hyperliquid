'use client'

import { usePortfolioData } from '../hooks/useHyperliquid'
import { hyperliquidService } from '../services/hyperliquid'

interface PositionsListProps {
  address?: string
}

export function PositionsList({ address }: PositionsListProps) {
  const { data: portfolioData, isLoading } = usePortfolioData(address)

  const perpetualPositions = portfolioData?.clearinghouseState?.assetPositions || []
  const spotBalances = portfolioData?.spotBalances || []

  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h2 className="text-xl font-semibold mb-4">Positions</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-gray-800 h-16 rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  const hasPositions = perpetualPositions.length > 0 || spotBalances.length > 0

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-xl font-semibold mb-4">Positions</h2>
      
      {!hasPositions ? (
        <div className="text-center py-8 text-gray-500">
          {address 
            ? 'No positions found for this wallet.' 
            : 'Connect a wallet to view your positions.'}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Perpetual Positions */}
          {perpetualPositions.length > 0 && (
            <div>
              <h3 className="text-lg font-medium mb-3 text-blue-400">Perpetual Positions</h3>
              <div className="space-y-2">
                {perpetualPositions.map((position, index) => {
                  const pnl = parseFloat(position.unrealizedPnl || '0')
                  const size = parseFloat(position.szi || '0')
                  const isPositive = pnl >= 0
                  
                  return (
                    <div
                      key={index}
                      className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-lg">{position.coin}</span>
                          <span className={`text-sm px-2 py-1 rounded ${
                            size > 0 ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                          }`}>
                            {size > 0 ? 'LONG' : 'SHORT'}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            isPositive ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {isPositive ? '+' : ''}{hyperliquidService.formatCurrency(pnl)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Size</p>
                          <p className="font-medium">{Math.abs(size).toFixed(4)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Entry Price</p>
                          <p className="font-medium">
                            {position.entryPx ? `$${parseFloat(position.entryPx).toFixed(2)}` : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400">Position Value</p>
                          <p className="font-medium">
                            {hyperliquidService.formatCurrency(parseFloat(position.positionValue || '0'))}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Spot Balances */}
          {spotBalances.length > 0 && (
            <div>
              <h3 className="text-lg font-medium mb-3 text-purple-400">Spot Balances</h3>
              <div className="space-y-2">
                {spotBalances.map((balance, index) => {
                  const total = parseFloat(balance.total || '0')
                  const hold = parseFloat(balance.hold || '0')
                  const available = total - hold
                  
                  if (total === 0) return null
                  
                  return (
                    <div
                      key={index}
                      className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-lg">{balance.coin}</span>
                        <span className="text-purple-400 text-sm">SPOT</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Total</p>
                          <p className="font-medium">{total.toFixed(6)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Available</p>
                          <p className="font-medium">{available.toFixed(6)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">In Orders</p>
                          <p className="font-medium">{hold.toFixed(6)}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}