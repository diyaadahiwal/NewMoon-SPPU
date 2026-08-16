import { Navbar } from './components/Navbar';
import { CircuitCall } from './components/CircuitCall';
import { WalletConnect } from './components/WalletConnect';
import { PrivacyCard } from './components/PrivacyCard';
import { WhyMidnight } from './components/WhyMidnight';
import { ComplianceHistory } from './components/ComplianceHistory';
import { useMidnight } from './hooks/useMidnight';
import { Sparkles, ExternalLink } from 'lucide-react';

export function App() {
  const {
    wallet,
    stage,
    receipt,
    provingError,
    verifiedCount,
    history,
    connectLaceWallet,
    connectDemoWallet,
    disconnectWallet,
    proveCompliance,
    resetVerification,
    config,
  } = useMidnight();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <Navbar
        wallet={wallet}
        onConnect={connectLaceWallet}
        onDisconnect={disconnectWallet}
      />

      {/* Main Content */}
      <main className="app-container" style={{ flex: 1 }}>
        {/* Hero Section */}
        <div style={{ marginTop: '40px', marginBottom: '10px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid var(--border-strong)',
            color: '#34d399',
            fontSize: '0.82rem',
            fontWeight: 600,
            marginBottom: '16px'
          }}>
            <Sparkles size={14} />
            <span>Midnight Builder Challenge — Level 2</span>
          </div>

          <h1 className="text-gradient" style={{
            fontSize: '2.6rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: '12px'
          }}>
            Prove Environmental Compliance.<br />Keep Your Data Private.
          </h1>

          <p style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '720px',
            lineHeight: 1.6
          }}>
            CarbonProof allows organizations to prove that their confidential environmental metrics satisfy regulatory or ESG compliance thresholds using <strong>Midnight Compact zero-knowledge circuits</strong> — without ever exposing the sensitive underlying data.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid-dashboard">
          {/* Main Proving Interface */}
          <div>
            <CircuitCall
              stage={stage}
              receipt={receipt}
              provingError={provingError}
              verifiedCount={verifiedCount}
              onProve={() => proveCompliance(config.defaultThreshold)}
              onReset={resetVerification}
            />

            {/* Compliance History Log */}
            <ComplianceHistory history={history} />
          </div>

          {/* Sidebar Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <WalletConnect
              wallet={wallet}
              onConnectLace={connectLaceWallet}
              onConnectDemo={connectDemoWallet}
              onDisconnect={disconnectWallet}
            />

            <PrivacyCard />
          </div>
        </div>

        {/* Deep Dive: Why Midnight? */}
        <WhyMidnight />
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'rgba(8, 13, 11, 0.9)',
        padding: '30px 24px',
        marginTop: '60px'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f8fafc' }}>
                CarbonProof
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>• Midnight Preprod</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Midnight Builder Challenge Level 2 • Rise In
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <a
              href="https://docs.midnight.network"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Midnight Docs</span>
              <ExternalLink size={12} />
            </a>
            <a
              href="https://faucet.preprod.midnight.network"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Preprod Faucet</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
