const Navigation = () => {
  return (
    <nav className="page-nav">
      <div className="nav-row">
        <a href="https://ptdt.taxi/ptdt-docs/mainguide.html" className="nav-link">Guide</a>
        <a href="https://ptdt.taxi/ptdt-docs/apidocs.html" className="nav-link">API</a>
        <a href="https://ptdt.taxi/ptdt-docs/dashboard.html" className="nav-link">Dashboard</a>
        <a href="https://whitepaper.ptdt.taxi/" className="nav-link" target="_blank" rel="noopener noreferrer">WhitePaper</a>
        <span className="nav-sep"></span>
        <a href="https://ptdt.taxi/ptdt-docs/verified.html" className="nav-link verified-tab">Verified ✓</a>
        <a href="https://ptdt.taxi/ptdt-docs/rebuttal.html" className="nav-link">Rebuttal</a>
        <a href="https://ptdt.taxi/scope.html" className="nav-link">Scope</a>
        <span className="nav-sep"></span>
        <a href="https://ptdt.taxi/stake.html" className="nav-link staking-tab">⚡ Staking</a>
        <a href="https://ptdt.taxi/grokfare.html" className="nav-link grok-tab">🤖 Grok Fare</a>
        <a href="#" className="nav-link active grok-tab">🧮 Stake Sim</a>
        <span className="nav-sep"></span>
        <a href="https://ptdt.taxi/ptdt-docs/downloads.html" className="nav-link">Downloads</a>
      </div>
    </nav>
  );
};

export default Navigation;
