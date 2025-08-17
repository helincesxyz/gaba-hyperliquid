'use client'

import { useState, useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { ArrowTopRightOnSquareIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface EmbeddedHyperlendProps {
  onClose?: () => void
}

export function EmbeddedHyperlend({ onClose }: EmbeddedHyperlendProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [iframeUrl, setIframeUrl] = useState('')
  const { user } = usePrivy()

  const hyperlendTestnetUrl = 'https://app.hyperlend.finance'

  useEffect(() => {
    // Get the connected wallet address
    const wallet = user?.linkedAccounts?.find(account => 
      account.type === 'wallet' || account.type === 'smart_wallet'
    )
    
    if (wallet?.address) {
      // For now, just use the base URL since Hyperlend doesn't support wallet injection via URL
      // The user will need to connect their wallet manually in the iframe
      setIframeUrl(hyperlendTestnetUrl)
    } else {
      setIframeUrl(hyperlendTestnetUrl)
    }
  }, [user])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg w-full h-full max-w-7xl max-h-[90vh] flex flex-col border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">HD</span>
            </div>
            <div>
              <h3 className="text-white font-semibold">Hyperlend</h3>
              <p className="text-gray-400 text-sm">Supply and borrow assets</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href={hyperlendTestnetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white transition-colors"
              title="Open in new tab"
            >
              <ArrowTopRightOnSquareIcon className="w-5 h-5" />
            </a>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Close"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
              <span className="text-gray-400">Loading Hyperlend...</span>
            </div>
          </div>
        )}

        {/* Embedded iframe */}
        <div className="flex-1 relative">
          {iframeUrl ? (
            <iframe
              src={iframeUrl}
              className="w-full h-full border-0"
              onLoad={() => setIsLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
              title="Hyperlend Lending Interface"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-gray-400">Loading...</div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 bg-gray-800">
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-400">
              Lending on Hyperlend - You'll need to connect your wallet ({user?.linkedAccounts?.find(account => account.type === 'wallet' || account.type === 'smart_wallet')?.address?.slice(0, 6)}...{user?.linkedAccounts?.find(account => account.type === 'wallet' || account.type === 'smart_wallet')?.address?.slice(-4)}) manually in the iframe
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-yellow-400 text-xs">Manual Connect Required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}