'use client';

import React from 'react';
import Image from 'next/image';

const EuCertificate: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={className}
      style={{
        width: 'min(92vw, calc(85vh * 0.72))',
        height: 'min(85vh, calc(92vw / 0.72))',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: '12px',
      }}
    >
      {/* Header Bar */}
      <div style={{
        padding: '12px 24px',
        background: '#151515',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderRadius: '12px 12px 0 0',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
        </div>
        <span style={{
          color: 'rgba(255,255,255,0.85)',
          fontSize: '12px',
          fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
          fontWeight: 500,
          marginLeft: 8,
        }}>
          EU Establishment Record — Shahid Enterprises
        </span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
          <img src="/images/eu_logo.svg" alt="EU Logo" width="24" height="16" style={{ borderRadius: '2px' }} />
        </div>
      </div>

      {/* Certificate Photo */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        flex: 1,
        minHeight: 0,
        background: '#fff'
      }}>
        <Image
          src="/images/cert_eu_8k.webp"
          alt="Official EU Export License for Shahid Enterprises"
          fill
          style={{ objectFit: 'contain' }}
          sizes="700px"
        />
      </div>

      {/* Footer Bar */}
      <div style={{
        padding: '14px 24px',
        background: '#111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#28c840',
            boxShadow: '0 0 6px #28c840',
          }} />
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontFamily: 'monospace' }}>
            REG # 06-MINFAL-SHE · EU APPROVED ESTABLISHMENT
          </span>
        </div>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: 'monospace' }}>
          Digital Twin Verified
        </span>
      </div>
    </div>
  );
};

export default EuCertificate;
