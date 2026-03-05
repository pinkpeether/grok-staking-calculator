import { useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import StakeForm from './components/StakeForm';
import Results from './components/Results';

// TODO: Replace with real Grok API key
const GROK_API_KEY = 'YOUR_GROK_API_KEY_HERE';
const GROK_API_URL = 'https://api.grok.com/v1/ask';

// PTDT Tokenomics (hardcoded as per requirements)
const TOKENOMICS = {
  tiers: {
    bronze: { apy: 12, minStake: 10, lockPeriod: 30 },
    silver: { apy: 15, minStake: 100, lockPeriod: 60 },
    gold: { apy: 18, minStake: 500, lockPeriod: 90 }
  },
  feeDistribution: {
    burn: 60,
    stakers: 40
  },
  currentPoolUSD: 10000 // Mock value - TODO: fetch from BSC RPC
};

function App() {
  const [results, setResults] = useState(null);

  // Mock Grok API call (replace with real implementation)
  const callGrokAPI = async (stakeData) => {
    // TODO: Implement real Grok API integration
    // For now, using mock response with realistic calculations

    const { amount, tier, lockPeriod } = stakeData;
    const tierConfig = TOKENOMICS.tiers[tier];

    // Calculate rewards based on APY
    const dailyAPY = tierConfig.apy / 365;
    const dailyReward = (amount * dailyAPY) / 100;
    const monthlyReward = dailyReward * 30;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock Grok response
    const mockResponse = {
      amount,
      tier,
      daily_reward: dailyReward,
      monthly_reward: monthlyReward,
      total_apy: tierConfig.apy,
      risk_note: generateRiskNote(amount, tier, lockPeriod)
    };

    /* 
    // Real Grok API implementation (uncomment when ready):
    try {
      const response = await fetch(GROK_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROK_API_KEY}`
        },
        body: JSON.stringify({
          amount,
          tier,
          lockPeriod,
          tokenomics: TOKENOMICS,
          query: `Analyze PTDT staking rewards for ${amount} tokens in ${tier} tier for ${lockPeriod} days. 
                  APY is ${tierConfig.apy}%. Provide realistic daily/monthly projections and risk assessment.`
        })
      });

      if (!response.ok) {
        throw new Error('Grok API request failed');
      }

      const data = await response.json();
      return {
        amount,
        tier,
        daily_reward: data.daily_reward,
        monthly_reward: data.monthly_reward,
        total_apy: data.total_apy,
        risk_note: data.risk_note
      };
    } catch (error) {
      console.error('Grok API error:', error);
      // Fallback to mock response
      return mockResponse;
    }
    */

    return mockResponse;
  };

  const generateRiskNote = (amount, tier, lockPeriod) => {
    const notes = [
      `Based on the ${tier.toUpperCase()} tier staking ${amount.toFixed(2)} PTDT for ${lockPeriod} days, 
       your rewards will accumulate from the 40% fee distribution pool. Remember: PTDT uses a deflationary 
       model where 60% of fees are burned, creating long-term value appreciation potential.`,

      `Your ${amount.toFixed(2)} PTDT stake in ${tier.toUpperCase()} tier is secured by smart contract 
       0xfa6A09A581447255BD916ad98cf852fEFbC72494 (verified on BscScan). Rewards are paid from real 
       protocol fees, not token inflation. The longer you stake, the more you benefit from compound rewards.`,

      `${tier.charAt(0).toUpperCase() + tier.slice(1)} tier analysis: With ${amount.toFixed(2)} PTDT locked 
       for ${lockPeriod} days, you're earning real yield from ride-hailing settlement fees. As protocol 
       adoption grows, so does the rewards pool. No inflation = sustainable growth model.`
    ];

    return notes[Math.floor(Math.random() * notes.length)];
  };

  const handleSimulate = async (stakeData) => {
    const grokResults = await callGrokAPI(stakeData);
    setResults(grokResults);
  };

  return (
    <>
      <ParticleCanvas />

      <div className="app-container">
        <Navigation />

        <main className="main-content">
          <div className="app-card">
            <div className="card-header">
              <h1 className="card-title">🧮 Grok-Stake-Sim</h1>
              <p className="card-subtitle">
                AI-Powered PTDT Staking Calculator | Calculate Your Rewards with Grok Intelligence
              </p>
            </div>

            <StakeForm onSimulate={handleSimulate} />

            <Results data={results} />
          </div>

          {/* Info Section */}
          <div style={{
            marginTop: '2rem',
            padding: '2rem',
            background: 'var(--bg-card)',
            borderRadius: '12px',
            border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '1.3rem',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              💡 How PTDT Staking Works
            </h3>
            <div style={{ 
              display: 'grid', 
              gap: '1rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6'
            }}>
              <p>
                <strong style={{ color: 'var(--pink-primary)' }}>Real Yield Model:</strong> Staking 
                rewards come from 40% of all protocol transaction fees. The other 60% is burned forever, 
                making PTDT deflationary.
              </p>
              <p>
                <strong style={{ color: 'var(--pink-primary)' }}>Three Tiers:</strong> Bronze (12% APY, 
                10 PTDT min), Silver (15% APY, 100 PTDT min), Gold (18% APY, 500 PTDT min). Higher tiers 
                = longer lock periods = better rewards.
              </p>
              <p>
                <strong style={{ color: 'var(--pink-primary)' }}>On-Chain Settlement:</strong> PTDT 
                serves as the infrastructure layer for global ride-hailing. Every ride generates fees, 
                creating sustainable, non-inflationary yield for stakers.
              </p>
              <p style={{ 
                padding: '1rem', 
                background: 'rgba(251, 11, 140, 0.05)', 
                borderRadius: '8px',
                borderLeft: '4px solid var(--pink-primary)'
              }}>
                <strong style={{ color: 'var(--pink-primary)' }}>⚠️ Simulation Disclaimer:</strong> This 
                calculator uses mock Grok API responses. Actual staking rewards depend on real-time protocol 
                fee volume. Always DYOR (Do Your Own Research) before staking.
              </p>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
