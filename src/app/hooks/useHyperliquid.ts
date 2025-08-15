import { useQuery } from '@tanstack/react-query'
import { hyperliquidService, type PortfolioData } from '../services/hyperliquid'

export function usePortfolioData(address?: string) {
  return useQuery({
    queryKey: ['portfolioData', address],
    queryFn: () => address ? hyperliquidService.getPortfolioData(address) : null,
    enabled: !!address,
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  })
}

export function useAccountValue(address?: string) {
  return useQuery({
    queryKey: ['accountValue', address],
    queryFn: () => address ? hyperliquidService.getAccountValue(address) : 0,
    enabled: !!address,
    refetchInterval: 30000,
    staleTime: 10000,
  })
}

export function useTotalPnL(address?: string) {
  return useQuery({
    queryKey: ['totalPnL', address],
    queryFn: () => address ? hyperliquidService.getTotalPnL(address) : 0,
    enabled: !!address,
    refetchInterval: 30000,
    staleTime: 10000,
  })
}

export function useAllAssets() {
  return useQuery({
    queryKey: ['allAssets'],
    queryFn: () => hyperliquidService.getAllAssets(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 5 * 60 * 1000,
  })
}

// Combined hook for convenience
export function useHyperliquid(address?: string) {
  const portfolioQuery = usePortfolioData(address)
  const accountValueQuery = useAccountValue(address)
  const totalPnLQuery = useTotalPnL(address)

  return {
    portfolioData: portfolioQuery.data,
    accountValue: accountValueQuery.data || 0,
    totalPnL: totalPnLQuery.data || 0,
    isLoading: portfolioQuery.isLoading || accountValueQuery.isLoading || totalPnLQuery.isLoading,
    error: portfolioQuery.error || accountValueQuery.error || totalPnLQuery.error,
  }
}