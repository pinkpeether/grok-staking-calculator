const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-cards">
          <div className="footer-card">
            <h3>| Quick Links</h3>
            <div className="footer-links-list">
              <a href="https://ptdt.taxi" target="_blank" rel="noopener noreferrer">🏠 Main Website</a>
              <a href="https://dapp.ptdt.taxi" target="_blank" rel="noopener noreferrer">📱 DApp Portal</a>
              <a href="https://ptdt.taxi/ptdt-docs/mainguide.html">🔗 Integration Guide</a>
              <a href="https://ptdt.taxi/ptdt-docs/apidocs.html">🔧 API Documentation</a>
              <a href="https://ptdt.taxi/ptdt-docs/securityresponse.html">🛡 Security Response</a>
              <a href="https://ptdt.taxi/ptdt-docs/dashboard.html">📊 Live Dashboard</a>
            </div>
          </div>

          <div className="footer-card">
            <h3>| Resources</h3>
            <div className="footer-links-list">
              <a href="https://bscscan.com/token/0x66c6Fc5E7F99272134a52DF9E88D94eD83E89278" target="_blank" rel="noopener noreferrer">📊 BscScan Contract</a>
              <a href="https://pancakeswap.finance/swap?outputCurrency=0x66c6Fc5E7F99272134a52DF9E88D94eD83E89278" target="_blank" rel="noopener noreferrer">💱 PancakeSwap</a>
              <a href="https://github.com/pinkpeether/peether-protocol" target="_blank" rel="noopener noreferrer">💻 GitHub Repository</a>
              <a href="https://dexscreener.com/bsc/0xF3a06E9Dc5d89B2fD8d7d30946c9aeddc5e01E28" target="_blank" rel="noopener noreferrer">📈 DexScreener Chart</a>
              <a href="https://whitepaper.ptdt.taxi/" target="_blank" rel="noopener noreferrer">📄 Whitepaper</a>
              <a href="https://ptdt.taxi/stake.html">⚡ Live Staking dApp</a>
            </div>
          </div>

          <div className="footer-card">
            <h3>| Social</h3>
            <div className="footer-links-list">
              <a href="https://x.com/PTDT_Token" target="_blank" rel="noopener noreferrer">🐦 Twitter / X</a>
              <a href="https://t.me/PeetherPTDT" target="_blank" rel="noopener noreferrer">✈️ Telegram</a>
              <a href="https://www.facebook.com/PTDToken/" target="_blank" rel="noopener noreferrer">📘 Facebook</a>
              <a href="https://youtube.com/@PinkTaxiGroupLtdUK" target="_blank" rel="noopener noreferrer">📺 YouTube</a>
              <a href="https://medium.com/pink-taxi/followers" target="_blank" rel="noopener noreferrer">📝 Medium</a>
            </div>
          </div>

          <div className="footer-card">
            <h3>| Contact</h3>
            <div className="footer-links-list">
              <a href="mailto:token@ptdt.taxi">✉️ token@ptdt.taxi</a>
              <a href="mailto:support@ptdt.taxi">🛟 support@ptdt.taxi</a>
              <a href="mailto:dev@ptdt.taxi">👨‍💻 dev@ptdt.taxi</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-tagline">Trust the &#123; Code &#125;, // Not the Cult!</p>
          <p className="footer-copyright">
            © 2026 Pink Taxi Group Ltd. UK | Contract: 0x66c6...9278 | Built by Solo Founder
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
