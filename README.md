# BENTO Interactive Litepaper

An interactive technical litepaper for Bento - a social-native user-generated prediction markets platform with leveraged trading capabilities.

## Features

### Interactive Visualizations

- **LMSR Pricing Simulator**: Real-time market pricing visualization using Logarithmic Market Scoring Rule
- **Two-Price System Simulator**: Dynamic spread calculation across different compartments
- **COMB Pool Simulator**: Compartmentalized liquidity with shock simulation and 72-hour rebalancing
- **Leverage Decay Calculator**: Visual representation of dynamic leverage based on probability and time

### Data-Driven Charts

- **Interest Rate Curves**: Utilization-based borrow APR across different risk tiers
- **Compartment Allocations**: LP capital distribution across Sports, Politics, Crypto, Culture, etc.
- **Rebalancing Timeline**: 72-hour gradual rebalancing visualization
- **Category Distribution**: Market volume breakdown by category

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
bento-litepaper/
├── app/
│   ├── page.tsx              # Landing page
│   └── litepaper/
│       └── page.tsx          # Main interactive litepaper
├── components/
│   ├── charts/               # Reusable chart components
│   │   ├── CategoryPieChart.tsx
│   │   ├── CompartmentBarChart.tsx
│   │   ├── InterestRateChart.tsx
│   │   └── RebalancingTimeline.tsx
│   ├── simulators/           # Interactive simulators
│   │   ├── COMBPoolSimulator.tsx
│   │   ├── LeverageDecayVisualizer.tsx
│   │   ├── LMSRVisualizer.tsx
│   │   └── TwoPriceSimulator.tsx
│   └── visuals/              # Static visualizations
├── lib/
│   ├── api.ts                # API client for Bento Analytics
│   ├── types.ts              # TypeScript interfaces
│   ├── math/                 # Mathematical functions
│   │   ├── lmsr.ts           # LMSR pricing calculations
│   │   ├── leverage.ts       # Dynamic leverage formulas
│   │   ├── pricing.ts        # Two-price system & spreads
│   │   └── rebalancing.ts    # Compartment rebalancing logic
│   └── utils/
│       └── cn.ts             # Utility functions
└── public/
    └── images/               # Static assets
```

## API Integration

The application integrates with Bento Analytics API for real-time data:

- **Base URL**: `https://bento-pratyaksh-jaybpksjb-pratyakshs-projects-63c02efd.vercel.app`
- **Endpoints**:
  - `/api/interest-rate` - Interest rate curves by utilization
  - `/api/compartments` - COMB Pool compartment data
  - `/api/rebalancing` - 72-hour rebalancing timeline
  - `/api/revenue` - Revenue distribution breakdown
  - `/api/risk-comparison` - Platform risk comparison

All API calls are cached for 1 hour using Next.js built-in caching.

## Key Simulators

### 1. LMSR Pricing Visualizer

Demonstrates how Bento prices prediction markets using the Logarithmic Market Scoring Rule. Users can:
- Adjust liquidity parameter (b)
- Modify YES/NO volume
- Simulate trades and see price impact
- Understand how depth affects slippage

### 2. Two-Price System Simulator

Shows how dynamic spreads protect LPs from exploitation:
- **Oracle Price**: Used for PnL calculation
- **Execution Price**: Oracle price + dynamic spreads
- Spreads adjust based on:
  - Utilization (compartment stress)
  - Skew (one-sided positioning)
  - Certainty (extreme probabilities)
  - Order size (large trades pay more)

### 3. COMB Pool Simulator

Visualizes compartmentalized risk management:
- Simulate PnL shocks on specific compartments
- Watch 72-hour gradual rebalancing
- See how isolation prevents contagion
- Understand target allocation restoration

### 4. Leverage Decay Calculator

Demonstrates dynamic leverage reduction:
- **Probability Decay**: Leverage reduces at extreme probabilities
- **Time Decay**: Leverage reduces near expiry
- Combined effect prevents late-stage farming
- Interactive visualization of leverage curves

## Development

### Math Library

All simulators use transparent, auditable math functions in `/lib/math/`:
- No black boxes
- Client-side calculations
- Fully documented formulas
- TypeScript type safety

### Chart Components

Reusable chart components built with Recharts:
- Responsive design
- Dark mode support
- Interactive tooltips
- Consistent styling

## Deployment

### Vercel (Recommended)

```bash
# Deploy to Vercel
vercel

# Or connect your GitHub repository to Vercel
# for automatic deployments on push
```

The app is optimized for Vercel with:
- Server-side rendering for SEO
- API route caching
- Automatic image optimization
- Edge network distribution

### Other Platforms

```bash
# Build static export
npm run build

# The output will be in .next/ directory
# Deploy to any static hosting provider
```

## Performance

- **Build Time**: ~2-3 seconds
- **Page Load**: Optimized with Next.js static generation
- **Bundle Size**: ~300KB gzipped (including charts)
- **Interactive Elements**: All simulators run client-side

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Implemented

✅ Complete litepaper content integration
✅ 4 interactive simulators (LMSR, Two-Price, COMB, Leverage)
✅ Real-time data visualization from API
✅ Responsive design (mobile, tablet, desktop)
✅ Dark mode support
✅ TypeScript type safety
✅ Client-side math calculations
✅ SEO optimization

## License

MIT License

## Built With

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
