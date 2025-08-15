'use client'

import { useState } from 'react'
import { ArrowTopRightOnSquareIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface EmbeddedHyperliquidProps {
  onClose?: () => void
}

export function EmbeddedHyperliquid({ onClose }: EmbeddedHyperliquidProps) {
  const [isLoading, setIsLoading] = useState(true)

  const hyperliquidTestnetUrl = 'https://app.hyperliquid-testnet.xyz'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg w-full h-full max-w-7xl max-h-[90vh] flex flex-col border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">HL</span>
            </div>
            <div>
              <h3 className="text-white font-semibold">Hyperliquid Testnet</h3>
              <p className="text-gray-400 text-sm">Trade perpetuals and spot</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href={hyperliquidTestnetUrl}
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
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
              <span className="text-gray-400">Loading Hyperliquid...</span>
            </div>
          </div>
        )}

        {/* Embedded iframe */}
        <div className="flex-1 relative">
          <iframe
            src={hyperliquidTestnetUrl}
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
            title="Hyperliquid Testnet Trading Interface"
          />
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 bg-gray-800">
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-400">
              Trading on Hyperliquid Testnet - Your positions will appear in the Perps tab
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-green-400 text-xs">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}