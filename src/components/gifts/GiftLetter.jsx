import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { useTypewriter } from '../../hooks/useTypewriter';
import { SURPRISE_CONFIG } from '../../data/surpriseData';

/**
 * Gift 1: Heartfelt Hindi + English Friendship Letter with Typewriter Effect
 */
export default function GiftLetter() {
  const { letter } = SURPRISE_CONFIG;
  const { displayedText } = useTypewriter(letter.content, 30, true);

  return (
    <div style={{ textAlign: 'left', position: 'relative', width: '100%' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(12px, 2.5vh, 24px)' }}>
        <span
          style={{
            background: 'rgba(212, 175, 55, 0.12)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            padding: 'clamp(4px, 1vh, 6px) clamp(12px, 2vw, 16px)',
            borderRadius: '50px',
            fontSize: 'clamp(0.7rem, 1.5vh, 0.8rem)',
            fontWeight: 600,
            color: 'var(--color-gold-dark)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: 'clamp(6px, 1.2vh, 10px)',
          }}
        >
          <Sparkles style={{ width: 'clamp(10px, 1.5vh, 14px)', height: 'clamp(10px, 1.5vh, 14px)' }} /> {letter.subtitle}
        </span>
        <h3 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.3rem, 3.5vh, 1.8rem)' }}>
          {letter.title}
        </h3>
      </div>

      {/* Letter Body in Glass Container */}
      <div
        className="glass-card"
        style={{
          padding: 'clamp(16px, 3vh, 30px)',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.75)',
          maxHeight: 'clamp(240px, 50vh, 400px)',
          overflowY: 'auto',
          border: '1px solid rgba(255, 255, 255, 0.9)',
          position: 'relative',
        }}
      >
        <p
          className="font-serif typing-cursor"
          style={{
            fontSize: 'clamp(0.85rem, 2vh, 1.05rem)',
            lineHeight: 1.8,
            color: 'var(--color-text-main)',
            whiteSpace: 'pre-line',
          }}
        >
          {displayedText}
        </p>
      </div>
    </div>
  );
}
