# GABA-hyperliquid-testnet

Execution layer for sophisticated multi-wallet strategies, for Hyperliquid and Hyperlend with expandable wallet cards and tabbed position views.

### Prerequisites

- Node.js 20+ (required for Next.js 15)
- npm or yarn
- A Privy app ID (sign up at [privy.io](https://privy.io))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/helincesxyz/gaba-hyperliquid.git
cd gaba-hyperliquid
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Privy app ID:
```env
NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id-here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) to view the app.

## Quick Start Guide

1. **Setup Wallet**
   - Add Hyperliquid Testnet to MetaMask (details above)
   - Connect wallet through Privy authentication

2. **Get Testnet Tokens**
   - Visit `https://app.hyperliquid-testnet.xyz`
   - Use the faucet to get testnet USDC

3. **Start Trading**
   - Click "Trade on Hyperliquid" in the Perps tab
   - Open some positions (BTC, ETH, SOL, etc.)
   - Return to see your positions in the portfolio
     Note: Some UI images are missing, so while the backend data is right, less-known tokens might not be shown in the UI yet. Use ETH to test better.

4. **Try Lending**
   - Click "Lend on Hyperlend" in the Lending tab
   - Supply assets to earn yield
   - Check your lending positions in the portfolio
     Note: As far as we tested, Hyperlend doesn't support the Tesnet tokens, so do not interact with your real assets. 

5. **Multi-Wallet Testing**
   - Click "Add Wallet" to connect additional wallets
   - Each wallet gets its own expandable card
   - Manage multiple portfolios simultaneously
   - All of your Privy wallets get connected instantly.

**You're all set!** 🎉 The app will show real testnet data and positions.

### Network Setup

The app is configured to work with the Hyperliquid testnet. Both Hyperliquid (perps/spot) and Hyperlend (lending) protocols run on the same network, so you only need to add one network to your wallet:

**Hyperliquid Testnet:**
- Network Name: `Hyperliquid Testnet`
- RPC URL: `https://rpc.hyperliquid-testnet.xyz/evm`
- Chain ID: `999`
- Currency Symbol: `USDC`
- Block Explorer: `https://explorer.hyperliquid-testnet.xyz`

Once connected to this network, you can seamlessly switch between Perps and Lending tabs without changing networks.

### Getting Testnet Tokens

To trade and lend on the testnet, you'll need testnet USDC tokens:

#### **Option 1: Hyperliquid Testnet Faucet**
1. Visit the Hyperliquid testnet app: `https://app.hyperliquid-testnet.xyz`
2. Connect your wallet to the testnet
3. Look for a "Faucet" or "Get Testnet Tokens" button
4. Request testnet USDC (usually 1000-10000 USDC per request)
Note: You first need to deposit in the mainnet to get testnet tokens.

### Testing Workflow

Once you have testnet tokens, here's how to test the full functionality:

1. **Fund Your Wallet**
   - Get testnet USDC using one of the methods above
   - Ensure your wallet is connected to Hyperliquid Testnet (Chain ID 999)

2. **Test Trading (Perps Tab)**
   - Click the "Trade on Hyperliquid" button in the Perps tab
   - Open some perpetual positions (BTC-USD, ETH-USD, etc.)
   - Close the embedded app and return to portfolio view
   - Your new positions should appear in the Perps tab with real P&L
     
4. **Monitor Portfolio**
   - Watch real-time updates of your positions
   - See live P&L calculations
   - Add multiple wallets to test multi-wallet functionality

**Note**: All transactions are on testnet, so they don't cost real money. The positions and P&L you see are based on real market data, but use testnet tokens.

### Troubleshooting

#### **"No positions showing"**
- Make sure you have testnet USDC in your wallet
- Open positions using the embedded trading apps
- It might be a UI problem since some components are missing in the UI, do F12 and check if the data is there. 
- Wait a few seconds and refresh - API data updates every 30 seconds

#### **"Wallet connection issues"**
- Ensure you're on Hyperliquid Testnet (Chain ID 999)
- Try disconnecting and reconnecting your wallet
- Clear browser cache if Privy has connection issues

#### **"Trading buttons not working"**
- Check the browser console for iframe security errors
- Some browsers block iframes - try a different browser
- Ensure JavaScript is enabled

#### **"Lending positions show as empty"**
-Do not interact with Hyperlend for now.

## API Integration

The app uses custom lightweight API clients for:
- **Hyperliquid API**: `https://api.hyperliquid-testnet.xyz/info`
  - `clearinghouseState` - Get perpetual positions
  - `spotClearinghouseState` - Get spot balances
  - `meta` - Get asset information
- **Hyperlend API**: `https://api.hyperlend.finance`
  - `getUserPositions` - Get lending/borrowing positions
  - `getMarkets` - Get available lending markets
  - `getHistoricalNetWorth` - Get portfolio history


### Key Files
- `services/hyperliquid-client.ts` - Custom Hyperliquid API client
- `services/hyperlend-client.ts` - Custom Hyperlend API client
- `services/hyperliquid.ts` - Portfolio data service layer
- `hooks/useHyperliquid.ts` - React Query hooks for data fetching
- `components/WalletPortfolioCard.tsx` - Main expandable wallet card
- `components/PerpsTab.tsx` - Trading positions table
- `components/LendingTab.tsx` - Lending positions interface

### Build and Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```
