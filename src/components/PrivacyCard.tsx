import React from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

export const PrivacyCard: React.FC = () => {
  return (
    <div className="glass-card" style={{ height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: 'rgba(245, 158, 11, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(245, 158, 11, 0.3)'
        }}>
          <Lock size={20} color="#fbbf24" />
        </div>
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>🔐 Privacy First</h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Zero-Knowledge Privacy Architecture</p>
        </div>
      </div>

      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.5 }}>
        Your underlying environmental operational data is never displayed or published on-chain. CarbonProof proves compliance without revealing your input.
      </p>

      {/* Comparison Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Strictly Private */}
        <div style={{
          padding: '14px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(239, 68, 68, 0.04)',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <EyeOff size={16} color="#f87171" />
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Strictly Private (Witness)
            </span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <li>Exact emissions tonnage (e.g. confidential tCO₂e)</li>
            <li>Operational energy & facility metrics</li>
            <li>Internal ESG auditing worksheets</li>
          </ul>
        </div>

        {/* Verifiably Public */}
        <div style={{
          padding: '14px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(16, 185, 129, 0.04)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Eye size={16} color="#34d399" />
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Verifiably Public (Ledger)
            </span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <li>Verification result (✓ COMPLIANT)</li>
            <li>Public regulatory threshold (&lt; 50 tCO₂e)</li>
            <li>Cryptographic ZK transaction proof</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
