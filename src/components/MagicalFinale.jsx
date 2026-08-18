import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import PageContainer from './PageContainer';

/**
 * Magical Finale & Thank You Component
 */
export default function MagicalFinale({ onReplay }) {
  useEffect(() => {
    // Grand fireworks & confetti burst on finale load!
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#D4AF37', '#F5E3E7', '#E6DCF5', '#FFB703'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#D4AF37', '#F5E3E7', '#E6DCF5', '#FFB703'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const triggerFireworks = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#E6C687', '#F5E3E7', '#E5D9F2', '#FFB703', '#FFFFFF'],
    });
  };

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.35, filter: 'blur(25px) brightness(2)', rotate: -4 }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)', rotate: 0 }}
      exit={{ opacity: 0, scale: 1.3, filter: 'blur(16px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '680px',
          padding: 'clamp(24px, 6vh, 50px) clamp(16px, 5vw, 36px)',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Floating Heart Header */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 'clamp(56px, 10vh, 80px)',
            height: 'clamp(56px, 10vh, 80px)',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F5E3E7 0%, #FAF8F5 100%)',
            border: '2px solid var(--color-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto clamp(16px, 3vh, 24px)',
            boxShadow: '0 12px 30px rgba(212, 175, 55, 0.35)',
          }}
        >
          <Heart style={{ width: 'clamp(28px, 5vh, 40px)', height: 'clamp(28px, 5vh, 40px)' }} color="#E8BFCA" fill="#E8BFCA" />
        </motion.div>

        {/* Personalized Message Card */}
        <h1
          className="font-script gold-shimmer"
          style={{
            fontSize: 'clamp(2.2rem, 8vh, 3.6rem)',
            lineHeight: 1.2,
            marginBottom: 'clamp(8px, 1.5vh, 14px)',
            fontWeight: 400,
          }}
        >
          {SURPRISE_CONFIG.finaleMessage}
        </h1>

        <p
          style={{
            fontSize: 'clamp(0.85rem, 2.2vh, 1.05rem)',
            color: 'var(--color-text-muted)',
            lineHeight: 1.7,
            maxWidth: 'min(520px, 90%)',
            margin: '0 auto clamp(20px, 4vh, 36px)',
          }}
        >
          {SURPRISE_CONFIG.finaleSubtext}
        </p>

        {/* Interactive Action Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'clamp(10px, 2vw, 16px)',
            flexWrap: 'wrap',
          }}
        >
          <button className="btn-luxe pulse-glow" onClick={triggerFireworks} style={{ padding: 'clamp(10px, 1.8vh, 14px) clamp(20px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
            <Sparkles size={18} /> Launch Fireworks 🎆
          </button>

          <button className="btn-secondary" onClick={onReplay} style={{ padding: 'clamp(10px, 1.8vh, 14px) clamp(20px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
            <RefreshCw size={16} /> Replay Experience
          </button>
        </div>

        {/* Footer Credit Tag */}
        <div style={{ marginTop: 'clamp(20px, 4vh, 40px)', paddingTop: 'clamp(12px, 2.5vh, 20px)', borderTop: '1px solid rgba(212, 175, 55, 0.2)', width: '100%' }}>
          <p style={{ fontSize: 'clamp(0.7rem, 1.5vh, 0.8rem)', color: 'var(--color-gold-dark)', fontWeight: 600 }}>
            Made with endless love & sparkles for Santushti✨
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
