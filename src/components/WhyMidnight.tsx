import React from 'react';
import { Sparkles, Factory, Sun, Droplets, Truck } from 'lucide-react';

export const WhyMidnight: React.FC = () => {
  const useCases = [
    {
      icon: <Factory size={20} color="#34d399" />,
      title: 'Carbon Emissions',
      desc: 'Prove emissions meet regional caps without disclosing factory outputs.'
    },
    {
      icon: <Sun size={20} color="#fbbf24" />,
      title: 'Renewable Mix',
      desc: 'Verify >80% renewable electricity usage without exposing power bills.'
    },
    {
      icon: <Droplets size={20} color="#60a5fa" />,
      title: 'Water & Waste',
      desc: 'Demonstrate conservation metrics without leaking production capacities.'
    },
    {
      icon: <Truck size={20} color="#a78bfa" />,
      title: 'Supply Chain ESG',
      desc: 'Verify supplier tier compliance without disclosing supplier identities.'
    }
  ];

  return (
    <div className="glass-card" style={{ marginTop: '24px' }}>
      <div style={{ maxWidth: '800px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={18} color="#34d399" />
          <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#34d399', letterSpacing: '0.06em' }}>
            Why Midnight?
          </span>
        </div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em', marginBottom: '10px' }}>
          Confidential Smart Contracts for Enterprise ESG
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Traditional transparent blockchains make all smart contract transaction data publicly visible to competitors and on-chain analytics. 
          <strong> CarbonProof</strong> leverages Midnight’s zero-knowledge architecture and Compact smart contracts to prove that sensitive ESG data satisfies regulatory criteria without disclosing the confidential operational metrics.
        </p>
      </div>

      {/* Visual Flow Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '16px 20px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(0, 0, 0, 0.4)',
        border: '1px solid var(--border-subtle)',
        marginBottom: '28px',
        textAlign: 'center'
      }}>
        <div style={{ padding: '8px 14px' }}>
          <span style={{ fontSize: '0.72rem', color: '#fbbf24', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
            STEP 1
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f8fafc' }}>
            Private ESG Data
          </span>
        </div>
        <span style={{ color: 'var(--emerald-500)', fontSize: '1.2rem', fontWeight: 800 }}>→</span>
        <div style={{ padding: '8px 14px' }}>
          <span style={{ fontSize: '0.72rem', color: '#34d399', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
            STEP 2
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#6ee7b7' }}>
            Compact ZK Proof
          </span>
        </div>
        <span style={{ color: 'var(--emerald-500)', fontSize: '1.2rem', fontWeight: 800 }}>→</span>
        <div style={{ padding: '8px 14px' }}>
          <span style={{ fontSize: '0.72rem', color: '#10b981', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
            STEP 3
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#34d399' }}>
            Preprod Verified
          </span>
        </div>
      </div>

      {/* Enterprise Scalability Grid */}
      <div>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
          Scalable Privacy Use Cases
        </h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px'
        }}>
          {useCases.map((uc, idx) => (
            <div key={idx} style={{
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              transition: 'border-color 0.2s ease'
            }}>
              <div style={{ marginBottom: '10px' }}>{uc.icon}</div>
              <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
                {uc.title}
              </h5>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {uc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
