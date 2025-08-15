import { Hyperliquid } from 'hyperliquid'

export interface AssetPosition {
  coin: string
  size: string
  szi: string
  entryPx?: string
  positionValue: string
  unrealizedPnl: string
  returnOnEquity: string
}

export interface SpotBalance {
  coin: string
  hold: string
  total: string
}

export interface PortfolioData {
  clearinghouseState: {
    assetPositions: AssetPosition[]
    marginSummary: {
      accountValue: string
      totalNtlPos: string
      totalRawUsd: string
    }
  }
  spotBalances: SpotBalance[]
}

class HyperliquidService {
  private info: any

  constructor() {
    this.info = new Hyperliquid({
      testnet: true
    }).info
  }

  async getPortfolioData(address: string): Promise<PortfolioData | null> {
    try {
      // Fetch clearinghouse state (perp positions)
      const clearinghouseState = await this.info.clearinghouseState({
        user: address
      })

      // Fetch spot balances
      const spotBalances = await this.info.spotClearinghouseState({
        user: address
      })

      return {
        clearinghouseState,
        spotBalances: spotBalances?.balances || []
      }
    } catch (error) {
      console.error('Error fetching portfolio data:', error)
      return null
    }
  }

  async getAccountValue(address: string): Promise<number> {
    try {
      const data = await this.getPortfolioData(address)
      if (!data) return 0

      const perpValue = parseFloat(data.clearinghouseState?.marginSummary?.accountValue || '0')
      
      // Calculate spot value
      const spotValue = data.spotBalances.reduce((total, balance) => {
        return total + parseFloat(balance.total)
      }, 0)

      return perpValue + spotValue
    } catch (error) {
      console.error('Error calculating account value:', error)
      return 0
    }
  }

  async getTotalPnL(address: string): Promise<number> {
    try {
      const data = await this.getPortfolioData(address)
      if (!data?.clearinghouseState?.assetPositions) return 0

      return data.clearinghouseState.assetPositions.reduce((total, position) => {
        return total + parseFloat(position.unrealizedPnl || '0')
      }, 0)
    } catch (error) {
      console.error('Error calculating PnL:', error)
      return 0
    }
  }

  async getAllAssets(): Promise<any[]> {
    try {
      return await this.info.allAssets()
    } catch (error) {
      console.error('Error fetching all assets:', error)
      return []
    }
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  formatPnL(value: number): { formatted: string; isPositive: boolean } {
    const isPositive = value >= 0
    return {
      formatted: this.formatCurrency(Math.abs(value)),
      isPositive
    }
  }
}

export const hyperliquidService = new HyperliquidService()