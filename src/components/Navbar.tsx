import React from 'react';
import { ShieldCheck, Leaf, Globe } from 'lucide-react';
import type { WalletState } from '../types/midnight';
import { MIDNIGHT_CONFIG } from '../config/midnight';

interface NavbarProps {
  wallet: WalletState;
  onConnect: (forceTest?: boolean) => void;
  onDisconnect: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ wallet, onConnect, onDisconnect }) => {
  return (
    <header style={{
      borderBottom: '1px solid var(--border-subtle)',
      backgroundColor: 'rgba(8, 13, 11, 0.85)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '16px 0'
    }}>
      <div style={{
        maxWidth: '1240px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)'
          }}>
            <Leaf size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff' }}>
                CarbonProof
              </span>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: '#34d399',
                padding: '2px 8px',
                borderRadius: '6px',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                LEVEL 2
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              Private ESG Compliance Verification
            </p>
          </div>
        </div>

        {/* Network Status & Wallet Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Midnight Preprod Indicator */}
          <div className="badge-network" title="Connected to Midnight Preprod Testnet">
            <span className="pulse-dot" />
            <span>{MIDNIGHT_CONFIG.networkName}</span>
          </div>

          {/* Wallet Button */}
          {wallet.isConnected ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid var(--border-strong)',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-mono)',
                color: '#6ee7b7'
              }}>
                <ShieldCheck size={16} color="#34d399" />
                <span>{wallet.shortAddress}</span>
              </div>
              <button
                onClick={onDisconnect}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => onConnect(false)}
              disabled={wallet.isConnecting}
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.9rem' }}
            >
              {wallet.isConnecting ? (
                <>
                  <div className="spinner" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <Globe size={18} />
                  <span>Connect Wallet</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
