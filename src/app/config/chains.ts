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

export const hyperlendTestnet = defineChain({
  id: 998,
  name: 'Hyperlend Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'USDC',
    symbol: 'USDC',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.hyperlend.finance/testnet'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Hyperlend Explorer',
      url: 'https://explorer.hyperlend.finance/testnet',
    },
  },
  testnet: true,
})