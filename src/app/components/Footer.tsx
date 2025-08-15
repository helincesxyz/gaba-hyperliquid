export function Footer() {
  return (
    <footer className="mt-12 py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              GABA Hyperliquid
            </h3>
            <p className="text-gray-400 text-sm">Multi-wallet portfolio manager</p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Connected to HyperLiquid Testnet</span>
            </div>
            
            <div className="flex items-center gap-4">
              <a 
                href="https://hyperliquid.xyz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                HyperLiquid
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>⚠️ This is a testnet application. Do not use with real funds.</p>
        </div>
      </div>
    </footer>
  )
}