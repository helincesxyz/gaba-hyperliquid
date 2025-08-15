import { defineChain } from 'viem'

export const hyperliquidTestnet = defineChain({
  id: 999,
  name: 'HyperLiquid Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'HYPE',
    symbol: 'HYPE',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.hyperliquid-testnet.xyz/evm'],
    },
  },
  blockExplorers: {
    default: {
      name: 'HyperLiquid Explorer',
      url: 'https://explorer.hyperliquid-testnet.xyz',
    },
  },
})