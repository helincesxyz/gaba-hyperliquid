import HyperliquidClient from './hyperliquid-client'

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
  private client: HyperliquidClient

  constructor() {
    this.client = new HyperliquidClient(true) // testnet = true
  }

  async getPortfolioData(address: string): Promise<PortfolioData | null> {
    try {
      console.log(`Getting portfolio data for address: ${address}`)
      
      // Fetch clearinghouse state (perp positions)
      const clearinghouseState = await this.client.clearinghouseState(address)
      console.log('Raw clearinghouse state response:', JSON.stringify(clearinghouseState, null, 2))

      // Fetch spot balances
      const spotBalances = await this.client.spotClearinghouseState(address)
      console.log('Raw spot balances response:', JSON.stringify(spotBalances, null, 2))

      const defaultClearinghouse = {
        assetPositions: [],
        marginSummary: {
          accountValue: '0',
          totalNtlPos: '0',
          totalRawUsd: '0'
        }
      }

      // Handle the API response structure properly
      let processedClearinghouse = defaultClearinghouse

      if (clearinghouseState && Object.keys(clearinghouseState).length > 0) {
        console.log('Processing clearinghouse state with keys:', Object.keys(clearinghouseState))
        
        // Try to extract positions from various possible response structures
        let assetPositions = []
        let marginSummary = {
          accountValue: '0',
          totalNtlPos: '0',
          totalRawUsd: '0'
        }

        // Check different possible structures
        if (clearinghouseState.assetPositions) {
          assetPositions = clearinghouseState.assetPositions
        } else if (Array.isArray(clearinghouseState)) {
          assetPositions = clearinghouseState
        } else if (clearinghouseState.positions) {
          assetPositions = clearinghouseState.positions
        } else if (clearinghouseState.data && clearinghouseState.data.assetPositions) {
          assetPositions = clearinghouseState.data.assetPositions
        }

        // Check for margin summary
        if (clearinghouseState.marginSummary) {
          marginSummary = clearinghouseState.marginSummary
        } else if (clearinghouseState.margin) {
          marginSummary = clearinghouseState.margin
        } else if (clearinghouseState.summary) {
          marginSummary = clearinghouseState.summary
        }

        console.log('Extracted positions:', assetPositions)
        console.log('Extracted margin summary:', marginSummary)

        processedClearinghouse = {
          assetPositions: assetPositions || [],
          marginSummary: marginSummary
        }
      }

      const processedSpotBalances = spotBalances?.balances || []

      console.log('Final processed data:', {
        clearinghouseState: processedClearinghouse,
        spotBalances: processedSpotBalances
      })

      return {
        clearinghouseState: processedClearinghouse as any,
        spotBalances: processedSpotBalances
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
      return await this.client.allAssets()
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