# GABA

A professional multi-wallet portfolio manager for Hyperliquid and Hyperlend with expandable wallet cards and tabbed position views.

## Features

- 🌐 **Multi-wallet support** with Privy authentication
- 📊 **Expandable wallet cards** showing account value and total P&L
- 💹 **Tabbed position views** - Perps (Hyperliquid) and Lending (Hyperlend)
- 🎯 **Professional trading interface** with position management
- 🔄 **Auto-refreshing data** every 30 seconds
- 📱 **Responsive design** optimized for all devices
- 🌙 **Clean dark theme** with green/red P&L indicators

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS v4
- **Wallet Integration**: Privy + Wagmi + Viem
- **Data Fetching**: React Query (TanStack Query)
- **APIs**: Custom lightweight clients for Hyperliquid & Hyperlend
- **Icons**: Heroicons React

## Getting Started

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

### 🚀 **Ready to Trade? Follow these steps:**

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

4. **Try Lending**
   - Click "Lend on Hyperlend" in the Lending tab
   - Supply assets to earn yield
   - Check your lending positions in the portfolio

5. **Multi-Wallet Testing**
   - Click "Add Wallet" to connect additional wallets
   - Each wallet gets its own expandable card
   - Manage multiple portfolios simultaneously

**You're all set!** 🎉 The app will show real testnet data and positions.

### Network Setup

The app is configured to work with Hyperliquid testnet. Both Hyperliquid (perps/spot) and Hyperlend (lending) protocols run on the same network, so you only need to add one network to your wallet:

**Hyperliquid Testnet:**
- Network Name: `Hyperliquid Testnet`
- RPC URL: `https://rpc.hyperliquid-testnet.xyz/evm`
- Chain ID: `999`
- Currency Symbol: `USDC`
- Block Explorer: `https://explorer.hyperliquid-testnet.xyz`

Once connected to this network, you can seamlessly switch between Perps and Lending tabs without needing to change networks.

### Getting Testnet Tokens

To actually trade and lend on the testnet, you'll need testnet USDC tokens:

#### **Option 1: Hyperliquid Testnet Faucet**
1. Visit the Hyperliquid testnet app: `https://app.hyperliquid-testnet.xyz`
2. Connect your wallet to the testnet
3. Look for a "Faucet" or "Get Testnet Tokens" button
4. Request testnet USDC (usually 1000-10000 USDC per request)

#### **Option 2: Community Channels**
1. Join the [Hyperliquid Discord](https://discord.gg/hyperliquid)
2. Navigate to testnet channels
3. Ask for testnet faucet links or request tokens
4. Follow community guidelines for token requests

#### **Option 3: Bridge from Other Testnets** (if available)
Some testnets support bridging from Ethereum testnets like Sepolia or Goerli. Check the Hyperliquid documentation for current bridge options.

### Testing Workflow

Once you have testnet tokens, here's how to test the full functionality:

1. **Fund Your Wallet**
   - Get testnet USDC using one of the methods above
   - Ensure your wallet is connected to Hyperliquid Testnet (Chain ID 999)

2. **Test Trading (Perps Tab)**
   - Click "Trade on Hyperliquid" button in the Perps tab
   - Open some perpetual positions (BTC-USD, ETH-USD, etc.)
   - Close the embedded app and return to portfolio view
   - Your new positions should appear in the Perps tab with real P&L

3. **Test Lending (Lending Tab)**
   - Click "Lend on Hyperlend" button in the Lending tab
   - Supply some USDC or other assets to earn yield
   - Optionally borrow against your supplied assets
   - Close the embedded app and return to portfolio view
   - Your lending positions should appear in the Lending tab

4. **Monitor Portfolio**
   - Watch real-time updates of your positions
   - See live P&L calculations
   - Add multiple wallets to test multi-wallet functionality

**Note**: All transactions are on testnet, so they don't cost real money. The positions and P&L you see are based on real market data but use testnet tokens.

### Troubleshooting

#### **"No positions showing"**
- Make sure you have testnet USDC in your wallet
- Actually open positions using the embedded trading apps
- Wait a few seconds and refresh - API data updates every 30 seconds

#### **"Wallet connection issues"**
- Ensure you're on Hyperliquid Testnet (Chain ID 999)
- Try disconnecting and reconnecting your wallet
- Clear browser cache if Privy has connection issues

#### **"Trading buttons not working"**
- Check browser console for iframe security errors
- Some browsers block iframes - try a different browser
- Ensure JavaScript is enabled

#### **"Lending positions show as empty"**
- Hyperlend positions are calculated from transaction history
- If you just started, make some supply/borrow transactions first
- API may take time to sync - check console for API logs

## Core Components

### Expandable Wallet Cards
- **Wallet overview** with name, address, total value, and P&L
- **Click to expand** revealing detailed position data
- **Color-coded P&L** (green for profit, red for loss)
- **Professional card design** with hover effects

### Tabbed Position Views
**Perps Tab (Hyperliquid)**:
- Trading positions table with coin, size, value, entry, mark price
- Real-time P&L and ROE calculations
- Position management actions
- Dark theme with alternating row colors

**Lending Tab (Hyperlend)**:
- Supplied positions with APR and amounts
- Borrowed positions with interest rates
- Supply/Borrow action buttons
- Token icons and clean lending interface

### Modern UI Design
- **Clean dark theme** with professional styling
- **GABA header** with wallet connection
- **Responsive layout** for all screen sizes
- **Smooth animations** and hover effects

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

## Development

### Project Structure
```
src/
├── app/
│   ├── components/          # React components
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API services
│   ├── config/             # Configuration files
│   └── page.tsx            # Main page
```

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

## Configuration

### Privy Setup
1. Sign up at [privy.io](https://privy.io)
2. Create a new app
3. Configure authentication methods (wallet, email, etc.)
4. Add your app ID to `.env.local`

### HyperLiquid Network
- **Testnet RPC**: `https://rpc.hyperliquid-testnet.xyz/evm`
- **Chain ID**: 999
- **Native Token**: HYPE
- **Explorer**: `https://explorer.hyperliquid-testnet.xyz`

## Safety Notice

⚠️ **This is a testnet application**
- Only use testnet tokens and addresses
- Do not input real private keys or mainnet wallets
- All data is from HyperLiquid testnet

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues:
- Open a GitHub issue
- Check the [HyperLiquid documentation](https://hyperliquid.gitbook.io)
- Join the [HyperLiquid Discord](https://discord.gg/hyperliquid)