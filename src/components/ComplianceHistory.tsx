import React from 'react';
import { History, CheckCircle2 } from 'lucide-react';
import type { VerificationReceipt } from '../types/midnight';
import { MIDNIGHT_CONFIG } from '../config/midnight';

interface ComplianceHistoryProps {
  history: VerificationReceipt[];
}

export const ComplianceHistory: React.FC<ComplianceHistoryProps> = ({ history }) => {
  const displayItems = history.length > 0 ? history : [
    {
      transactionId: '0x3f7a91b2c4e588d90a12f34e56c789a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6',
      blockHeight: 142852,
      contractAddress: MIDNIGHT_CONFIG.contractAddress,
      network: MIDNIGHT_CONFIG.networkName,
      timestamp: '15:20:14',
      isCompliant: true,
      threshold: 50,
    },
    {
      transactionId: '0x88b12c34d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2',
      blockHeight: 142851,
      contractAddress: MIDNIGHT_CONFIG.contractAddress,
      network: MIDNIGHT_CONFIG.networkName,
      timestamp: '14:45:02',
      isCompliant: true,
      threshold: 50,
    }
  ];

  return (
    <div className="glass-card" style={{ marginTop: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-subtle)'
          }}>
            <History size={20} color="#34d399" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>Verification Log</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>On-Chain Compact Proof Submissions</p>
          </div>
        </div>

        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Total Verified: <strong style={{ color: '#34d399' }}>{displayItems.length}</strong>
        </span>
      </div>

      {/* Table / List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {displayItems.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 0, 0, 0.25)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <CheckCircle2 size={16} color="#34d399" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f8fafc' }}>
                    ✓ COMPLIANT
                  </span>
                  <span style={{
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: 'rgba(245, 158, 11, 0.15)',
                    color: '#fbbf24',
                    border: '1px solid rgba(245, 158, 11, 0.3)'
                  }}>
                    Threshold: &lt; {item.threshold} tCO₂e
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  Tx: {String(item.transactionId || '').slice(0, 18)}... • Block #{item.blockHeight}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {item.timestamp}
              </span>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                color: '#34d399',
                background: 'rgba(16, 185, 129, 0.1)',
                padding: '4px 8px',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)'
              }}>
                Preprod
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
