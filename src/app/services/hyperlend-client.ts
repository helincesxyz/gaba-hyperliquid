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
      console.log(`Fetching Hyperlend positions for address: ${address}`)
      
      // Get user transaction history to calculate positions
      const [transactions, valueChange, markets] = await Promise.all([
        this.getUserTransactionHistory(address, 1000),
        this.getUserValueChange(address),
        this.getMarkets()
      ])

      console.log('Hyperlend data:', { transactions, valueChange, markets })

      // Calculate net positions from transactions
      const positions: Record<string, { supplied: number; borrowed: number }> = {}

      // Ensure transactions is an array before processing
      const transactionsArray = Array.isArray(transactions) ? transactions : []
      
      transactionsArray.forEach(tx => {
        if (!positions[tx.token]) {
          positions[tx.token] = { supplied: 0, borrowed: 0 }
        }

        switch (tx.type) {
          case 'supply':
            positions[tx.token].supplied += tx.amount
            break
          case 'withdraw':
            positions[tx.token].supplied -= tx.amount
            break
          case 'borrow':
            positions[tx.token].borrowed += tx.amount
            break
          case 'repay':
            positions[tx.token].borrowed -= tx.amount
            break
        }
      })

      // Convert to display format
      const supplied: Array<{ token: string; name: string; apr: number; amount: number }> = []
      const borrowed: Array<{ token: string; name: string; apr: number; amount: number }> = []

      Object.entries(positions).forEach(([token, pos]) => {
        const market = markets.find(m => m.token === token)
        
        if (pos.supplied > 0) {
          supplied.push({
            token,
            name: market?.name || token,
            apr: market?.supplyApr || 0,
            amount: pos.supplied
          })
        }

        if (pos.borrowed > 0) {
          borrowed.push({
            token,
            name: market?.name || token,
            apr: market?.borrowApr || 0,
            amount: pos.borrowed
          })
        }
      })

      return { supplied, borrowed }
    } catch (error) {
      console.error('Error fetching user positions:', error)
      // Return empty positions instead of mock data
      return {
        supplied: [],
        borrowed: []
      }
    }
  }
}

export { HyperlendClient }
export default HyperlendClient