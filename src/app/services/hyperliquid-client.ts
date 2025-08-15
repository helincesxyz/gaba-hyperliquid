/**
 * Lightweight Hyperliquid API Client
 * Custom implementation to avoid module resolution issues
 */

const BASE_URL = 'https://api.hyperliquid-testnet.xyz'
const ENDPOINT = '/info'

interface APIResponse<T = any> {
  data?: T
  error?: string
}

class HyperliquidClient {
  private baseUrl: string

  constructor(testnet: boolean = true) {
    this.baseUrl = testnet ? 'https://api.hyperliquid-testnet.xyz' : 'https://api.hyperliquid.xyz'
  }

  private async makeRequest<T>(payload: any): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}/info`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        console.warn(`API request failed: ${response.status} ${response.statusText}`)
        return {} as T // Return empty object instead of throwing
      }

      return await response.json()
    } catch (error) {
      console.warn('API request failed:', error)
      return {} as T // Return empty object instead of throwing
    }
  }

  async clearinghouseState(user: string) {
    console.log(`Fetching clearinghouse state for ${user}`)
    return this.makeRequest({
      type: 'clearinghouseState',
      user,
    })
  }

  async spotClearinghouseState(user: string) {
    console.log(`Fetching spot clearinghouse state for ${user}`)
    return this.makeRequest({
      type: 'spotClearinghouseState', 
      user,
    })
  }

  async allAssets() {
    // For testnet, we'll return some mock data for now
    // In production, this would be the meta endpoint
    try {
      const meta = await this.makeRequest({
        type: 'meta'
      }) as any
      return meta?.universe || []
    } catch (error) {
      console.error('Error fetching assets:', error)
      return []
    }
  }

  async meta() {
    return this.makeRequest({
      type: 'meta'
    })
  }

  async spotMeta() {
    return this.makeRequest({
      type: 'spotMeta'
    })
  }
}

export { HyperliquidClient }
export default HyperliquidClient