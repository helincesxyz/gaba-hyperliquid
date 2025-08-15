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

### Network Setup

The app is configured to work with both Hyperliquid and Hyperlend testnets. Users will need to add these networks to their wallets:

**Hyperliquid Testnet:**
- Network Name: `Hyperliquid Testnet`
- RPC URL: `https://rpc.hyperliquid-testnet.xyz/evm`
- Chain ID: `999`
- Currency Symbol: `USDC`
- Block Explorer: `https://explorer.hyperliquid-testnet.xyz`

**Hyperlend Testnet:**
- Network Name: `Hyperlend Testnet`
- RPC URL: `https://rpc.hyperlend.finance/testnet`
- Chain ID: `998`
- Currency Symbol: `USDC`
- Block Explorer: `https://explorer.hyperlend.finance/testnet`

The app includes a network switcher in the header to easily switch between networks for different protocol interactions.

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