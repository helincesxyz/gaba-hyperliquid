import { defineChain } from 'viem'

export const hyperliquidTestnet = defineChain({
  id: 999,
  name: 'Hyperliquid Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'USDC',
    symbol: 'USDC',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.hyperliquid-testnet.xyz/evm'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Hyperliquid Explorer',
      url: 'https://explorer.hyperliquid-testnet.xyz',
    },
  },
  testnet: true,
})

// Hyperlend runs on Hyperliquid network - same chain for both protocols
export const hyperlendTestnet = hyperliquidTestnet