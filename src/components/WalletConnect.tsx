import React, { useState } from 'react';
import { Wallet, AlertCircle, Copy, Check, Sparkles } from 'lucide-react';
import type { WalletState } from '../types/midnight';
import { MIDNIGHT_CONFIG } from '../config/midnight';

interface WalletConnectProps {
  wallet: WalletState;
  onConnectLace: () => void;
  onConnectDemo: () => void;
  onDisconnect: () => void;
}

export const WalletConnect: React.FC<WalletConnectProps> = ({
  wallet,
  onConnectLace,
  onConnectDemo,
  onDisconnect,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        {/* Card Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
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
              <Wallet size={20} color="#34d399" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>Midnight Wallet</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Lace DApp Connector v4</p>
            </div>
          </div>

          <span style={{
            fontSize: '0.75rem',
            padding: '4px 10px',
            borderRadius: '999px',
            fontWeight: 600,
            background: wallet.isConnected ? 'rgba(16, 185, 129, 0.15)' : 'rgba(148, 163, 184, 0.1)',
            color: wallet.isConnected ? '#34d399' : 'var(--text-muted)',
            border: wallet.isConnected ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(148, 163, 184, 0.2)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            {wallet.isConnected ? (
              <>
                <span className="pulse-dot" style={{ width: '6px', height: '6px' }} />
                <span>Connected</span>
              </>
            ) : (
              'Disconnected'
            )}
          </span>
        </div>

        {/* State Display */}
        {wallet.isConnected ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{
              padding: '14px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Shielded Address
                </span>
                <button
                  onClick={handleCopy}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: copied ? '#34d399' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem'
                  }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#6ee7b7'
              }}>
                {wallet.shortAddress}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px'
            }}>
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)'
              }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Network</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>
                  {MIDNIGHT_CONFIG.networkName}
                </span>
              </div>
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)'
              }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Provider</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#34d399' }}>
                  {wallet.walletName || 'Lace DApp API'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Connect your <strong>Midnight Lace Wallet</strong> to authenticate your session and submit proofs to Midnight Preprod.
            </p>

            {wallet.error && (
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                fontSize: '0.82rem',
                lineHeight: 1.4
              }}>
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>{wallet.error}</div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {wallet.isConnected ? (
          <button
            onClick={onDisconnect}
            className="btn-secondary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Disconnect Wallet
          </button>
        ) : (
          <>
            <button
              onClick={onConnectLace}
              disabled={wallet.isConnecting}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {wallet.isConnecting ? (
                <>
                  <div className="spinner" />
                  <span>Requesting Lace Popup...</span>
                </>
              ) : (
                <>
                  <Wallet size={18} />
                  <span>Connect Lace Wallet</span>
                </>
              )}
            </button>

            <button
              onClick={onConnectDemo}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}
            >
              <Sparkles size={14} color="#34d399" />
              <span>Use Demo Preprod Wallet (Offline Testing)</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
