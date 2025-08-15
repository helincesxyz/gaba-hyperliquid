'use client'

import { PrivyProvider } from '@privy-io/react-auth'
import { WagmiProvider } from '@privy-io/wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { http } from 'viem'
import { hyperliquidTestnet, hyperlendTestnet } from './config/chains'
import { createConfig } from 'wagmi'

const queryClient = new QueryClient()

const wagmiConfig = createConfig({
  chains: [hyperliquidTestnet, hyperlendTestnet],
  transports: {
    [hyperliquidTestnet.id]: http('https://rpc.hyperliquid-testnet.xyz/evm'),
    [hyperlendTestnet.id]: http('https://rpc.hyperlend.finance/testnet'),
  },
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || 'your-privy-app-id'}
      config={{
        appearance: {
          theme: 'dark',
          accentColor: '#676FFF',
        },
        embeddedWallets: {
          createOnLogin: 'all-users',
        },
        loginMethods: ['wallet', 'email'],
      }}
    >
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={wagmiConfig}>
          {children}
        </WagmiProvider>
      </QueryClientProvider>
    </PrivyProvider>
  )
}