const Results = ({ data }) => {
  if (!data) return null;

  const { amount, tier, daily_reward, monthly_reward, total_apy, risk_note } = data;

  // Calculate chart data (30 days projection)
  const chartData = [];
  for (let day = 1; day <= 30; day++) {
    chartData.push({
      day,
      accumulated: (daily_reward * day).toFixed(2)
    });
  }

  return (
    <div className="results-container">
      <h3 style={{ 
        fontSize: '1.5rem', 
        fontWeight: '700', 
        marginBottom: '1.5rem',
        background: 'var(--gradient-pink)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        🤖 Grok AI Analysis Results
      </h3>

      <div className="results-grid">
        <div className="result-card">
          <div className="result-label">Daily Reward</div>
          <div className="result-value">
            {daily_reward.toFixed(4)}
            <span className="result-unit">PTDT</span>
          </div>
        </div>

        <div className="result-card">
          <div className="result-label">Monthly Reward</div>
          <div className="result-value">
            {monthly_reward.toFixed(2)}
            <span className="result-unit">PTDT</span>
          </div>
        </div>

        <div className="result-card">
          <div className="result-label">Total APY</div>
          <div className="result-value">
            {total_apy}
            <span className="result-unit">%</span>
          </div>
        </div>

        <div className="result-card">
          <div className="result-label">Staked Amount</div>
          <div className="result-value" style={{ color: 'var(--text-primary)' }}>
            {amount.toFixed(2)}
            <span className="result-unit">PTDT</span>
          </div>
        </div>
      </div>

      {/* 30-Day Projection Chart */}
      <div className="chart-container">
        <h4 className="chart-title">📈 30-Day Reward Accumulation</h4>
        {[7, 14, 21, 30].map(day => {
          const accumulated = parseFloat(chartData[day - 1].accumulated);
          const maxValue = parseFloat(chartData[29].accumulated);
          const percentage = (accumulated / maxValue) * 100;

          return (
            <div key={day} className="chart-bar">
              <div className="chart-bar-header">
                <span className="chart-bar-label">Day {day}</span>
                <span className="chart-bar-value">{accumulated.toFixed(2)} PTDT</span>
              </div>
              <div style={{ width: '100%', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                <div 
                  className="chart-bar-fill" 
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fee Distribution Breakdown */}
      <div style={{ marginTop: '2rem' }}>
        <h4 className="chart-title">🔥 PTDT Fee Distribution Model</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{
            background: 'rgba(251, 11, 140, 0.1)',
            padding: '1.5rem',
            borderRadius: '10px',
            border: '1px solid rgba(251, 11, 140, 0.3)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--pink-primary)' }}>
              60%
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Burned Forever
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Permanent supply reduction
            </div>
          </div>

          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '1.5rem',
            borderRadius: '10px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--green-success)' }}>
              40%
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Staker Rewards
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Real yield, no inflation
            </div>
          </div>
        </div>
      </div>

      {/* Grok's Risk Note */}
      {risk_note && (
        <div className="risk-note">
          <div className="risk-note-title">
            🤖 Grok's Analysis
          </div>
          <div className="risk-note-content">
            {risk_note}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'var(--bg-card)',
        borderRadius: '12px',
        textAlign: 'center',
        border: '1px solid var(--border-light)'
      }}>
        <h4 style={{ 
          color: 'var(--text-primary)', 
          marginBottom: '1rem',
          fontSize: '1.2rem'
        }}>
          ⚡ Ready to Stake for Real?
        </h4>
        <p style={{ 
          color: 'var(--text-secondary)', 
          marginBottom: '1.5rem',
          lineHeight: '1.6'
        }}>
          This simulation shows projected rewards based on current tokenomics. 
          Actual rewards may vary based on protocol fee volume.
        </p>
        <a
          href="https://ptdt.taxi/stake.html"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            background: 'var(--gradient-pink)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            boxShadow: 'var(--shadow-pink)',
            transition: 'transform 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          🚀 Stake Live on PTDT
        </a>
      </div>
    </div>
  );
};

export default Results;
