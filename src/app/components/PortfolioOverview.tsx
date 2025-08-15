'use client'

import { useAccountValue, useTotalPnL } from '../hooks/useHyperliquid'
import { hyperliquidService } from '../services/hyperliquid'

interface PortfolioOverviewProps {
  address?: string
}

export function PortfolioOverview({ address }: PortfolioOverviewProps) {
  const { data: accountValue, isLoading: isLoadingValue } = useAccountValue(address)
  const { data: totalPnL, isLoading: isLoadingPnL } = useTotalPnL(address)

  const formatPnL = (value: number) => {
    return hyperliquidService.formatPnL(value)
  }

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-xl font-semibold mb-4">Portfolio Overview</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Total Value</p>
          {isLoadingValue ? (
            <div className="animate-pulse bg-gray-700 h-8 w-24 rounded mt-1"></div>
          ) : (
            <p className="text-2xl font-bold">
              {hyperliquidService.formatCurrency(accountValue || 0)}
            </p>
          )}
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Unrealized PnL</p>
          {isLoadingPnL ? (
            <div className="animate-pulse bg-gray-700 h-8 w-24 rounded mt-1"></div>
          ) : (
            <p
              className={`text-2xl font-bold ${
                totalPnL && totalPnL > 0
                  ? 'text-green-500'
                  : totalPnL && totalPnL < 0
                  ? 'text-red-500'
                  : 'text-gray-500'
              }`}
            >
              {totalPnL ? (
                <>
                  {formatPnL(totalPnL).isPositive ? '+' : '-'}
                  {formatPnL(totalPnL).formatted}
                </>
              ) : (
                '$0.00'
              )}
            </p>
          )}
        </div>
      </div>
      
      {!address && (
        <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-center text-gray-400">
            Connect a wallet to view your portfolio data
          </p>
        </div>
      )}
    </div>
  )
}