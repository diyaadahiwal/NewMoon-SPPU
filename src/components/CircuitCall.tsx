import React, { useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Sparkles, 
  FileCheck2, 
  RotateCcw,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { ProvingStage, VerificationReceipt } from '../types/midnight';

interface CircuitCallProps {
  stage: ProvingStage;
  receipt: VerificationReceipt | null;
  provingError: string | null;
  verifiedCount: number;
  onProve: () => void;
  onReset: () => void;
}

export const CircuitCall: React.FC<CircuitCallProps> = ({
  stage,
  receipt,
  provingError,
  verifiedCount,
  onProve,
  onReset,
}) => {
  // Fire celebratory confetti on verification success
  useEffect(() => {
    if (stage === 'success') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#34d399', '#6ee7b7', '#f59e0b', '#ffffff'],
      });
    }
  }, [stage]);

  const isProcessing = stage === 'preparing' || stage === 'proving' || stage === 'submitting';

  return (
    <div className="glass-card" style={{ position: 'relative' }}>
      {/* Decorative Glow */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      {/* Main Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <span style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#34d399',
            fontWeight: 700,
            display: 'block',
            marginBottom: '4px'
          }}>
            Midnight Compact Smart Contract
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
            ESG Compliance Verification
          </h2>
        </div>
        
        <div style={{
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)'
        }}>
          Verified on-chain: <strong style={{ color: '#34d399' }}>{verifiedCount}</strong>
        </div>
      </div>

      {/* Requirement & Hidden Private Input Card */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {/* Compliance Requirement Statement */}
        <div style={{
          padding: '18px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(0, 0, 0, 0.35)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <FileCheck2 size={18} color="#34d399" />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Public Rule
            </span>
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
            Emissions &lt; 50 tCO₂e
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Threshold parameter enforced on-chain by the Compact circuit.
          </p>
        </div>

        {/* Private Operational Metric Card (Hidden by Design) */}
        <div style={{
          padding: '18px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(16, 185, 129, 0.04)',
          border: '1px solid var(--border-strong)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Lock size={18} color="#fbbf24" />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fbbf24', textTransform: 'uppercase' }}>
              Private Input (Witness)
            </span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '1.1rem',
            fontWeight: 700,
            color: '#6ee7b7',
            marginBottom: '4px'
          }}>
            <span>🔒</span>
            <span>Private environmental metric</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Confidential operational data evaluated strictly off-chain.
          </p>
        </div>
      </div>

      {/* Proof Pipeline Stage Indicators */}
      {isProcessing && (
        <div className="stepper-container">
          <div className={`step-item ${stage === 'preparing' ? 'active' : 'completed'}`}>
            <div className="step-circle">
              {stage === 'preparing' ? <div className="spinner" /> : <Check size={16} />}
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc' }}>
                Preparing private verification...
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Constructing confidential witness context off-chain
              </div>
            </div>
          </div>

          <div className={`step-item ${stage === 'proving' ? 'active' : stage === 'submitting' ? 'completed' : ''}`}>
            <div className="step-circle">
              {stage === 'proving' ? <div className="spinner" /> : stage === 'submitting' ? <Check size={16} /> : '2'}
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc' }}>
                Generating proof locally...
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Executing Compact ZK circuit against proving key
              </div>
            </div>
          </div>

          <div className={`step-item ${stage === 'submitting' ? 'active' : ''}`}>
            <div className="step-circle">
              {stage === 'submitting' ? <div className="spinner" /> : '3'}
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc' }}>
                Submitting proof to Midnight Preprod...
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Verifying on-chain state transition & balancing transaction
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Result Display */}
      {stage === 'success' && receipt && (
        <div style={{
          padding: '24px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.15) 0%, rgba(4, 120, 87, 0.08) 100%)',
          border: '1px solid var(--emerald-500)',
          boxShadow: '0 0 30px rgba(16, 185, 129, 0.25)',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.6)'
            }}>
              <CheckCircle2 size={24} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
                ✓ COMPLIANCE VERIFIED
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#6ee7b7' }}>
                Your private environmental metric satisfied the compliance requirement.
              </p>
            </div>
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '8px',
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--border-strong)',
            marginBottom: '16px'
          }}>
            <Lock size={16} color="#fbbf24" />
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fbbf24' }}>
              🔐 Proved without revealing your input
            </span>
          </div>

          {/* Verification Details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            fontSize: '0.82rem',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '14px',
            borderRadius: 'var(--radius-sm)'
          }}>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block' }}>Network</span>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>{receipt.network}</span>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block' }}>Transaction ID</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#6ee7b7', wordBreak: 'break-all' }}>
                {String(receipt.transactionId || '').slice(0, 18)}...
              </span>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block' }}>Contract Address</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
                {String(receipt.contractAddress || '').slice(0, 16)}...
              </span>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block' }}>Block Height</span>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>#{receipt.blockHeight}</span>
            </div>
          </div>
        </div>
      )}

      {/* Failed Result Display */}
      {stage === 'failed' && (
        <div style={{
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <AlertCircle size={22} color="#ef4444" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fca5a5' }}>
              Compliance Verification Failed
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#fca5a5', lineHeight: 1.5, marginBottom: '12px' }}>
            {provingError || 'The proof could not be generated or submitted. Please check your wallet connection and try again.'}
          </p>
          <button
            onClick={onReset}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <RotateCcw size={14} />
            <span>Try Again</span>
          </button>
        </div>
      )}

      {/* Main Action Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        paddingTop: '16px',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={18} color="#34d399" />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Zero-Knowledge Proof verified on Midnight Preprod
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {stage === 'success' ? (
            <button onClick={onReset} className="btn-secondary">
              <RotateCcw size={16} />
              <span>Verify Another Metric</span>
            </button>
          ) : (
            <button
              onClick={onProve}
              disabled={isProcessing}
              className="btn-primary"
              style={{ minWidth: '220px' }}
            >
              {isProcessing ? (
                <>
                  <div className="spinner" />
                  <span>Proving & Submitting...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>PROVE COMPLIANCE</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
