/**
 * Hyperlend API Client
 * For fetching lending/borrowing data from Hyperlend protocol
 */

const BASE_URL = 'https://api.hyperlend.finance'

interface HyperlendResponse<T = any> {
  data?: T
  error?: string
}

interface UserValueChange {
  address: string
  balanceChangeLast24h: number
  // Add other fields as needed
}

interface HistoricalNetWorth {
  timestamp: number
  netWorthUsd: number
  // Add other fields as needed
}

interface Market {
  token: string
  name: string
  supplyApr: number
  borrowApr: number
  totalSupply: number
  totalBorrow: number
  // Add other fields as needed
}

interface UserTransaction {
  type: 'supply' | 'borrow' | 'repay' | 'withdraw'
  token: string
  amount: number
  timestamp: number
  // Add other fields as needed
}

class HyperlendClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = BASE_URL
  }

  private async makeRequest<T>(endpoint: string, params: Record<string, any>): Promise<T> {
    const url = new URL(`${this.baseUrl}${endpoint}`)
    
    // Add query parameters
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value.toString())
      }
    })

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Hyperlend API request failed:', error)
      throw error
    }
  }

  async getUserValueChange(address: string): Promise<UserValueChange> {
    return this.makeRequest('/data/user/valueChange', {
      address,
      chain: 'hyperEvm'
    })
  }

  async getHistoricalNetWorth(address: string): Promise<HistoricalNetWorth[]> {
    return this.makeRequest('/data/user/historicalNetWorth', {
      address,
      chain: 'hyperEvm'
    })
  }

  async getMarkets(): Promise<Market[]> {
    return this.makeRequest('/data/markets', {
      chain: 'hyperEvm'
    })
  }

  async getUserTransactionHistory(address: string, limit: number = 100, skip: number = 0): Promise<UserTransaction[]> {
    return this.makeRequest('/data/user/transactionHistory', {
      chain: 'hyperEvm',
      address,
      limit,
      skip
    })
  }

  async getInterestRateHistory(token: string): Promise<any[]> {
    return this.makeRequest('/data/interestRateHistory', {
      chain: 'hyperEvm',
      token
    })
  }

  // Mock data for development - replace with actual user positions when API supports it
  async getUserPositions(address: string): Promise<{
    supplied: Array<{
      token: string
      name: string
      apr: number
      amount: number
      logo?: string
    }>
    borrowed: Array<{
      token: string
      name: string
      apr: number
      amount: number
      logo?: string
    }>
  }> {
    try {
      // In a real implementation, this would fetch actual user positions
      // For now, return mock data based on markets
      const markets = await this.getMarkets()
      
      // Mock some positions for demonstration
      return {
        supplied: [
          {
            token: 'USDC',
            name: 'USD Coin',
            apr: 1.4,
            amount: 5000,
          },
          {
            token: 'ETH',
            name: 'Ethereum',
            apr: 3.1,
            amount: 12000,
          }
        ],
        borrowed: [
          {
            token: 'USDC',
            name: 'USD Coin',
            apr: 5.2,
            amount: 10000,
          }
        ]
      }
    } catch (error) {
      console.error('Error fetching user positions:', error)
      return {
        supplied: [],
        borrowed: []
      }
    }
  }
}

export { HyperlendClient }
export default HyperlendClient