import { useState } from 'react';

const TIERS = {
  bronze: { name: 'Bronze', apy: 12, minStake: 10, lockPeriod: 30, color: 'bronze' },
  silver: { name: 'Silver', apy: 15, minStake: 100, lockPeriod: 60, color: 'silver' },
  gold: { name: 'Gold', apy: 18, minStake: 500, lockPeriod: 90, color: 'gold' }
};

const StakeForm = ({ onSimulate }) => {
  const [amount, setAmount] = useState('');
  const [selectedTier, setSelectedTier] = useState('bronze');
  const [lockPeriod, setLockPeriod] = useState(30);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid PTDT amount');
      return;
    }

    const tier = TIERS[selectedTier];
    if (parsedAmount < tier.minStake) {
      alert(`Minimum stake for ${tier.name} tier is ${tier.minStake} PTDT`);
      return;
    }

    setIsLoading(true);
    await onSimulate({
      amount: parsedAmount,
      tier: selectedTier,
      lockPeriod: lockPeriod
    });
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">💰 PTDT Amount to Stake</label>
        <input
          type="number"
          className="form-input"
          placeholder="Enter PTDT amount (e.g., 100)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">🎯 Select Staking Tier</label>
        <div className="tier-selector">
          {Object.entries(TIERS).map(([key, tier]) => (
            <div
              key={key}
              className={`tier-option ${tier.color} ${selectedTier === key ? 'selected' : ''}`}
              onClick={() => {
                setSelectedTier(key);
                setLockPeriod(tier.lockPeriod);
              }}
            >
              <div className="tier-name">{tier.name}</div>
              <div className="tier-apy">{tier.apy}% APY</div>
              <div className="tier-min">Min: {tier.minStake} PTDT</div>
              <div className="tier-min">{tier.lockPeriod} Days Lock</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">🔒 Lock Period (Days)</label>
        <input
          type="number"
          className="form-input"
          value={lockPeriod}
          onChange={(e) => setLockPeriod(parseInt(e.target.value))}
          min={TIERS[selectedTier].lockPeriod}
          required
        />
        <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
          Minimum: {TIERS[selectedTier].lockPeriod} days for {TIERS[selectedTier].name} tier
        </small>
      </div>

      <button
        type="submit"
        className="btn-primary"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="loading-spinner"></span>
            {' '}Consulting Grok AI...
          </>
        ) : (
          '🤖 Simulate with Grok'
        )}
      </button>

      <div style={{ 
        marginTop: '1rem', 
        padding: '1rem', 
        background: 'rgba(251, 11, 140, 0.05)', 
        borderRadius: '8px',
        fontSize: '0.9rem',
        color: 'var(--text-secondary)'
      }}>
        <strong style={{ color: 'var(--pink-primary)' }}>ℹ️ Note:</strong> This simulator uses
        mock Grok API responses. Real staking is live at{' '}
        <a 
          href="https://ptdt.taxi/stake.html" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: 'var(--pink-primary)', textDecoration: 'underline' }}
        >
          ptdt.taxi/stake.html
        </a>
      </div>
    </form>
  );
};

export default StakeForm;
