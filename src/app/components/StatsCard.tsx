'use client'

import { useAccountValue, useTotalPnL, usePortfolioData } from '../hooks/useHyperliquid'
import { hyperliquidService } from '../services/hyperliquid'

interface StatsCardProps {
  address?: string
}

export function StatsCard({ address }: StatsCardProps) {
  const { data: accountValue } = useAccountValue(address)
  const { data: totalPnL } = useTotalPnL(address)
  const { data: portfolioData } = usePortfolioData(address)

  const activePositions = portfolioData?.clearinghouseState?.assetPositions?.length || 0
  const spotBalances = portfolioData?.spotBalances?.filter(b => parseFloat(b.total) > 0)?.length || 0
  const totalPositions = activePositions + spotBalances

  const marginSummary = portfolioData?.clearinghouseState?.marginSummary
  const leverage = marginSummary ? 
    (parseFloat(marginSummary.totalNtlPos) / parseFloat(marginSummary.accountValue)).toFixed(2) : '0.00'

  const stats = [
    {
      label: 'Portfolio Value',
      value: accountValue ? hyperliquidService.formatCurrency(accountValue) : '$0.00',
      color: 'text-blue-400'
    },
    {
      label: 'Unrealized PnL',
      value: totalPnL ? `${totalPnL >= 0 ? '+' : ''}${hyperliquidService.formatCurrency(totalPnL)}` : '$0.00',
      color: totalPnL && totalPnL > 0 ? 'text-green-500' : totalPnL && totalPnL < 0 ? 'text-red-500' : 'text-gray-400'
    },
    {
      label: 'Active Positions',
      value: totalPositions.toString(),
      color: 'text-purple-400'
    },
    {
      label: 'Leverage',
      value: `${leverage}x`,
      color: parseFloat(leverage) > 5 ? 'text-red-400' : parseFloat(leverage) > 2 ? 'text-yellow-400' : 'text-green-400'
    }
  ]

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-xl font-semibold mb-4">Portfolio Stats</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className={`text-lg font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      
      {!address && (
        <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-center text-gray-400 text-sm">
            Connect a wallet to view detailed stats
          </p>
        </div>
      )}
    </div>
  )
}