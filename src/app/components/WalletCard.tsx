'use client'

import { usePrivy, useWallets } from '@privy-io/react-auth'
import { useAccount, useBalance } from 'wagmi'
import { useAccountValue } from '../hooks/useHyperliquid'
import { hyperliquidService } from '../services/hyperliquid'

export function WalletCard() {
  const { user, linkWallet } = usePrivy()
  const { wallets } = useWallets()
  const { address } = useAccount()
  const { data: balance, refetch: refetchBalance } = useBalance({
    address,
    chainId: 999,
  })
  const { data: accountValue, refetch: refetchAccountValue } = useAccountValue(address)

  const handleAddWallet = async () => {
    try {
      await linkWallet()
    } catch (error) {
      console.error('Failed to add wallet:', error)
    }
  }

  const handleRefresh = async () => {
    await Promise.all([
      refetchBalance(),
      refetchAccountValue(),
    ])
  }

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-xl font-semibold mb-4">Connected Wallets</h2>
      
      <div className="space-y-4">
        {wallets.map((wallet) => (
          <div
            key={wallet.address}
            className="bg-gray-800 rounded-lg p-4 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium capitalize">{wallet.walletClientType}</span>
              <span className="text-sm text-green-500">Connected</span>
            </div>
            
            <div className="text-sm text-gray-400 mb-3">
              {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">HYPE Balance:</span>
                <span className="font-medium">
                  {balance ? `${Number(balance.formatted).toFixed(4)}` : 'Loading...'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-500">Portfolio Value:</span>
                <span className="font-medium">
                  {accountValue !== undefined 
                    ? hyperliquidService.formatCurrency(accountValue)
                    : 'Loading...'
                  }
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-500">Network:</span>
                <span className="font-medium">HL Testnet</span>
              </div>
            </div>
          </div>
        ))}
        
        {wallets.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No wallets connected
          </div>
        )}
      </div>
      
      <div className="mt-4 space-y-2">
        <button 
          onClick={handleAddWallet}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
        >
          Add Wallet
        </button>
        <button 
          onClick={handleRefresh}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
        >
          Refresh Balances
        </button>
      </div>
    </div>
  )
}