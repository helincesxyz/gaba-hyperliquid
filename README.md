# GABA Hyperliquid

A multi-wallet portfolio manager for Hyperliquid that shows both HyperCore (perps/spot) and HyperEVM positions in a sleek dark-themed interface.

## Features

- 🌐 **Multi-wallet support** with Privy authentication
- 📊 **Real-time portfolio tracking** across HyperCore and HyperEVM
- 💹 **Live PnL calculations** with color-coded profit/loss indicators
- 🎯 **Position management** for both perpetual and spot assets
- 🔄 **Auto-refreshing data** every 30 seconds
- 📱 **Responsive design** optimized for all devices
- 🌙 **Dark theme** for comfortable viewing

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Wallet Integration**: Privy + Wagmi + Viem
- **Data Fetching**: React Query
- **HyperCore API**: Official Hyperliquid SDK
- **HyperEVM**: Chain ID 999 (Testnet)

## Getting Started

### Prerequisites

- Node.js 18.17+ (recommended: 18.18+ or 20+)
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

## Core Components

### Wallet Connection
- Connect multiple wallets using Privy
- Support for MetaMask, WalletConnect, and embedded wallets
- Add/remove wallet functionality

### Portfolio Dashboard
- **Total account value** across all connected wallets
- **Real-time PnL tracking** with green/red indicators
- **Position overview** showing all active trades

### HyperCore Integration
- Fetch perpetual positions via HyperLiquid API
- Display spot balances and available funds
- Calculate total account value and unrealized PnL
- Real-time price updates

### HyperEVM Integration
- Connect to HyperEVM RPC (Chain ID 999)
- Show HYPE token balance
- Support for ERC20 tokens and DeFi protocols

## API Integration

The app integrates with:
- **HyperLiquid Testnet API**: `https://api.hyperliquid-testnet.xyz/info`
- **HyperEVM RPC**: `https://rpc.hyperliquid-testnet.xyz/evm`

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
- `services/hyperliquid.ts` - HyperCore API integration
- `hooks/useHyperliquid.ts` - React Query hooks for data fetching
- `components/PortfolioOverview.tsx` - Main portfolio display
- `components/PositionsList.tsx` - Position management interface
- `components/WalletCard.tsx` - Wallet connection UI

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