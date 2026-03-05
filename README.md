# 🧮 Grok-Stake-Sim

**AI-Powered PTDT Staking Calculator**

Simulate PTDT staking rewards using Grok AI intelligence. Built with Vite + React + JSX.

---

## 🚀 Project Overview

Grok-Stake-Sim is a web application that allows users to simulate staking rewards for the **PTDT (Peether Pink Taxi Drive Token)** protocol. The app integrates with **xAI's Grok API** to provide intelligent reward projections based on real tokenomics.

### Key Features

- **Three Staking Tiers**: Bronze (12% APY), Silver (15% APY), Gold (18% APY)
- **Grok AI Integration**: Mock API ready for real Grok implementation
- **Real Tokenomics**: 60% burn + 40% staker rewards (no inflation)
- **30-Day Projections**: Visual reward accumulation charts
- **Dark Theme UI**: Matching ptdt.taxi brand (pink/purple gradients)
- **Particle Canvas**: Animated background with 60 particles
- **Mobile-First**: Fully responsive design
- **Production-Ready**: SEO optimized, structured data, social meta tags

---

## 📦 Tech Stack

- **Framework**: Vite 5.0
- **Library**: React 18
- **Language**: JavaScript (JSX, no TypeScript)
- **Styling**: Pure CSS3 (CSS Variables + Grid/Flexbox)
- **HTTP Client**: Axios (for future Grok API calls)
- **Deployment**: Static HTML (ready for ptdt.taxi hosting)

---

## 🛠 Installation & Setup

### Prerequisites

- Node.js 16+ and npm

### Steps

1. **Extract the project:**
   ```bash
   cd grok-stake-sim
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```
   Output: `dist/` folder

5. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
grok-stake-sim/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── ParticleCanvas.jsx    # Animated background (60 particles)
│   │   ├── Navigation.jsx        # Top nav bar (matching grokfare)
│   │   ├── Footer.jsx            # Footer with social links
│   │   ├── StakeForm.jsx         # Stake input form + tier selector
│   │   └── Results.jsx           # Results display + charts
│   ├── App.jsx             # Main application logic
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles (PTDT brand system)
├── index.html              # HTML template with SEO
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
└── README.md               # This file
```

---

## 🎨 Design System

### Color Variables (from ptdt.taxi)

```css
--bg-primary: #0A0A0F;        /* Dark background */
--bg-card: #1A1A24;           /* Card background */
--text-primary: #E8E8F0;      /* White text */
--pink-primary: #fb0b8c;      /* PTDT pink */
--purple-primary: #a855f7;    /* Purple accent */
--green-success: #10B981;     /* Success green */
--gradient-pink: linear-gradient(135deg, #fb0b8c 0%, #ff4da6 50%, #a855f7 100%);
```

### Typography

- **Font**: System font stack (San Francisco, Segoe UI, Roboto)
- **Headings**: Pink gradient text (`-webkit-background-clip: text`)
- **Body**: 16px base, 1.6 line-height

### Components

- **App Card**: Gradient border (pink), glass background
- **Buttons**: Pink gradient with shadow (`--shadow-pink`)
- **Tier Selector**: Grid layout, hover effects, selected state
- **Results Cards**: Dark background, green accent for rewards
- **Charts**: Simple CSS bar charts (no external libraries)

---

## 🤖 Grok API Integration

### Current Status: **MOCK RESPONSES**

The app currently uses **mock Grok API responses** with realistic reward calculations based on PTDT tokenomics.

### Implementing Real Grok API

1. **Get API Key**: Obtain from xAI (https://x.ai/api)

2. **Update `src/App.jsx`**:
   ```javascript
   const GROK_API_KEY = 'your_actual_api_key_here';
   ```

3. **Uncomment Real API Code**:
   Find the commented block in `callGrokAPI()` function:
   ```javascript
   // Real Grok API implementation (uncomment when ready):
   ```

4. **API Request Format**:
   ```javascript
   POST https://api.grok.com/v1/ask
   Headers: {
     'Content-Type': 'application/json',
     'Authorization': 'Bearer YOUR_API_KEY'
   }
   Body: {
     amount: 100,
     tier: 'silver',
     lockPeriod: 60,
     tokenomics: { ... },
     query: "Analyze PTDT staking rewards..."
   }
   ```

5. **Expected Response**:
   ```javascript
   {
     daily_reward: 0.0411,
     monthly_reward: 1.233,
     total_apy: 15,
     risk_note: "Your Silver tier stake..."
   }
   ```

---

## 📊 PTDT Tokenomics (Hardcoded)

```javascript
const TOKENOMICS = {
  tiers: {
    bronze: { apy: 12, minStake: 10, lockPeriod: 30 },
    silver: { apy: 15, minStake: 100, lockPeriod: 60 },
    gold: { apy: 18, minStake: 500, lockPeriod: 90 }
  },
  feeDistribution: {
    burn: 60,        // 60% of fees burned permanently
    stakers: 40      // 40% distributed to stakers
  },
  currentPoolUSD: 10000  // Mock value
};
```

### TODO: Live Pool Data from BSC RPC

Replace mock `currentPoolUSD` with real-time data:

```javascript
// Fetch from BSC RPC
const Web3 = require('web3');
const web3 = new Web3('https://bsc-dataseed.binance.org');

const STAKING_CONTRACT = '0xfa6A09A581447255BD916ad98cf852fEFbC72494';
const rewardsPool = await web3.eth.call({
  to: STAKING_CONTRACT,
  data: '0x0359fea9'  // rewardsPool() function selector
});
```

---

## 🔗 Smart Contract Addresses

- **PTDT Token**: `0x66c6Fc5E7F99272134a52DF9E88D94eD83E89278`
- **Staking Contract**: `0xfa6A09A581447255BD916ad98cf852fEFbC72494`
- **LP Pair (PTDT/WBNB)**: `0xF3a06E9Dc5d89B2fD8d7d30946c9aeddc5e01E28`
- **Chain**: BNB Smart Chain (BSC) - Chain ID 56

---

## 🌐 Deployment

### For ptdt.taxi Hosting

1. **Build production bundle:**
   ```bash
   npm run build
   ```

2. **Output**: `dist/` folder contains:
   - `index.html`
   - `assets/` (JS + CSS bundles)

3. **Upload to server:**
   ```bash
   # Example: Upload to ptdt.taxi/grok-stake-sim/
   scp -r dist/* user@ptdt.taxi:/var/www/ptdt.taxi/grok-stake-sim/
   ```

4. **Access**: `https://ptdt.taxi/grok-stake-sim.html`

### Alternative: GitHub Pages

```bash
npm install gh-pages --save-dev
```

Add to `package.json`:
```json
"scripts": {
  "deploy": "vite build && gh-pages -d dist"
}
```

Deploy:
```bash
npm run deploy
```

---

## 🧪 Testing Checklist

- [ ] Form validation (negative/zero amounts)
- [ ] Minimum stake enforcement per tier
- [ ] Loading state during simulation
- [ ] Results display with charts
- [ ] Responsive design (mobile/tablet/desktop)
- [ ] Particle canvas animation
- [ ] Navigation links to ptdt.taxi pages
- [ ] Footer social links
- [ ] "Stake Live" CTA button
- [ ] Mock API delay (2 seconds)

---

## 📝 TODOs

### High Priority
- [ ] **Real Grok API Key** - Replace mock responses
- [ ] **Live Pool Data** - Fetch from BSC RPC (`rewardsPool()` function)
- [ ] **Error Handling** - Add try/catch for API failures
- [ ] **Rate Limiting** - Implement debounce for rapid submissions

### Medium Priority
- [ ] **Historical Data** - Store past simulations in localStorage
- [ ] **USD Conversion** - Fetch live PTDT price from DexScreener
- [ ] **Compound Interest** - Add toggle for compounding vs linear
- [ ] **Export PDF** - Generate downloadable simulation report

### Low Priority
- [ ] **Multi-Language** - i18n support (EN, ES, ZH)
- [ ] **Dark/Light Toggle** - Add theme switcher (currently dark-only)
- [ ] **Animations** - Framer Motion for smoother transitions
- [ ] **Analytics** - Google Analytics / Plausible tracking

---

## 🤝 Contributing

This is a **solo-founded project** by the PTDT team. For questions or suggestions:

- **Email**: dev@ptdt.taxi
- **Twitter**: [@PTDT_Token](https://x.com/PTDT_Token)
- **Telegram**: [t.me/PeetherPTDT](https://t.me/PeetherPTDT)

---

## 📜 License

© 2026 Pink Taxi Group Ltd. UK | All Rights Reserved

**Trust the { Code }, // Not the Cult!**

---

## 🔗 Related Links

- **Main Website**: https://ptdt.taxi
- **Live Staking dApp**: https://ptdt.taxi/stake.html
- **Grokfare Tool**: https://ptdt.taxi/grokfare.html
- **Whitepaper**: https://whitepaper.ptdt.taxi
- **BscScan**: https://bscscan.com/token/0x66c6Fc5E7F99272134a52DF9E88D94eD83E89278
- **DexScreener**: https://dexscreener.com/bsc/0xF3a06E9Dc5d89B2fD8d7d30946c9aeddc5e01E28

---

**Built with 💪 by the PTDT Solo Founder**

*Every contract, dApp, page, and design.*
