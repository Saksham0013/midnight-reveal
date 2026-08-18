import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import PageContainer from './PageContainer';

/**
 * Cinematic Birthday Intro Component
 */
export default function CinematicIntro({ onProceed }) {
  return (
    <PageContainer
      initial={{ opacity: 0, scale: 1.35, filter: 'blur(20px) brightness(1.8)', y: 40 }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)', y: 0 }}
      exit={{ opacity: 0, scale: 0.85, filter: 'blur(12px) brightness(0.6)', y: -40 }}
      transition={{ duration: 1.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '680px',
          padding: 'clamp(24px, 5vh, 50px) clamp(16px, 5vw, 36px)',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Floating background decorative icons */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            opacity: 0.15,
            pointerEvents: 'none',
          }}
        >
          <Sparkles size={180} color="var(--color-gold)" />
        </motion.div>

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(212, 175, 55, 0.12)',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            padding: 'clamp(6px, 1vh, 8px) clamp(14px, 2vw, 20px)',
            borderRadius: '50px',
            marginBottom: 'clamp(16px, 3vh, 24px)',
          }}
        >
          <Sparkles size={16} color="var(--color-gold-dark)" />
          <span style={{ fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)', fontWeight: 600, color: 'var(--color-gold-dark)' }}>
            {SURPRISE_CONFIG.introGreeting}
          </span>
        </motion.div>

        {/* Big Script Greeting */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-script"
          style={{
            fontSize: 'clamp(2.2rem, 7.5vh, 3.5rem)',
            color: 'var(--color-text-main)',
            marginBottom: 'clamp(4px, 1vh, 8px)',
            lineHeight: 1.1,
          }}
        >
          For {SURPRISE_CONFIG.recipientName}
        </motion.h2>

        {/* Shimmer Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-display gold-shimmer"
          style={{
            fontSize: 'clamp(1.6rem, 5.5vh, 2.5rem)',
            fontWeight: 800,
            marginBottom: 'clamp(12px, 2.5vh, 20px)',
            letterSpacing: '1px',
            lineHeight: '1.4',
          }}
        >
          {SURPRISE_CONFIG.introTitle}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            fontSize: 'clamp(0.85rem, 2.2vh, 1.05rem)',
            color: 'var(--color-text-muted)',
            lineHeight: 1.6,
            maxWidth: 'min(520px, 90%)',
            margin: '0 auto clamp(20px, 4vh, 36px)',
          }}
        >
          {SURPRISE_CONFIG.introSubtext}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <button className="btn-luxe pulse-glow" onClick={onProceed} style={{ padding: 'clamp(10px, 2vh, 14px) clamp(24px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
            <Gift size={20} />
            Begin The Magic ✨
          </button>
        </motion.div>
      </div>
    </PageContainer>
  );
}
