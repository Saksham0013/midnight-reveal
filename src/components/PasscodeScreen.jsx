import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Sparkles, Delete } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import PageContainer from './PageContainer';

/**
 * 4-Digit Passcode Screen Component
 */
export default function PasscodeScreen({ onUnlock }) {
  const [pin, setPin] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleKeyPress = (digit) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);

      if (newPin.length === 4) {
        verifyPin(newPin);
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const verifyPin = (code) => {
    if (code === SURPRISE_CONFIG.passcode) {
      setTimeout(() => {
        onUnlock();
      }, 400);
    } else {
      setErrorShake(true);
      setTimeout(() => {
        setPin('');
        setErrorShake(false);
      }, 600);
    }
  };

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.4, z: -500, rotateY: -25, filter: 'blur(14px)' }}
      animate={{ opacity: 1, scale: 1, z: 0, rotateY: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.3, z: 300, rotateY: 20, filter: 'blur(12px)' }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '420px',
          padding: 'clamp(16px, 3.5vh, 24px) clamp(16px, 4vw, 20px)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Lock Icon */}
        <motion.div
          animate={errorShake ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          style={{
            width: 'clamp(48px, 8vh, 64px)',
            height: 'clamp(48px, 8vh, 64px)',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F5E3E7 0%, #FAF8F5 100%)',
            border: '1px solid var(--color-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto clamp(8px, 1.5vh, 12px)',
            boxShadow: '0 8px 24px rgba(212, 175, 55, 0.25)',
          }}
        >
          {pin.length === 4 && pin === SURPRISE_CONFIG.passcode ? (
            <Unlock style={{ width: 'clamp(20px, 3.5vh, 28px)', height: 'clamp(20px, 3.5vh, 28px)' }} color="var(--color-gold-dark)" />
          ) : (
            <Lock style={{ width: 'clamp(20px, 3.5vh, 28px)', height: 'clamp(20px, 3.5vh, 28px)' }} color="var(--color-gold-dark)" />
          )}
        </motion.div>

        {/* Title */}
        <h1
          className="font-display gold-shimmer"
          style={{
            fontSize: 'clamp(1.3rem, 3vh, 1.75rem)',
            letterSpacing: '1px',
            marginBottom: 'clamp(4px, 1vh, 8px)',
            fontWeight: 700,
          }}
        >
          Secret Entry
        </h1>
        <p
          style={{
            fontSize: 'clamp(0.75rem, 1.8vh, 0.9rem)',
            color: 'var(--color-text-muted)',
            marginBottom: 'clamp(8px, 2vh, 16px)',
          }}
        >
          Enter the 4-digit passcode to unlock your surprise
        </p>

        {/* 4 Digit PIN Dots */}
        <motion.div
          animate={errorShake ? { x: [-12, 12, -8, 8, 0] } : {}}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'clamp(8px, 2.5vw, 16px)',
            marginBottom: 'clamp(12px, 2.5vh, 20px)',
          }}
        >
          {[0, 1, 2, 3].map((index) => {
            const isFilled = pin.length > index;
            return (
              <motion.div
                key={index}
                animate={isFilled ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                style={{
                  width: 'clamp(14px, 2.5vh, 20px)',
                  height: 'clamp(14px, 2.5vh, 20px)',
                  borderRadius: '50%',
                  border: '2px solid var(--color-gold)',
                  background: isFilled
                    ? 'linear-gradient(135deg, #D4AF37 0%, #E6C687 100%)'
                    : 'transparent',
                  boxShadow: isFilled ? '0 0 14px rgba(212, 175, 55, 0.6)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              />
            );
          })}
        </motion.div>

        {/* Glass Numeric Keypad */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'clamp(6px, 1.2vh, 10px)',
            maxWidth: '260px',
            margin: '0 auto clamp(8px, 1.5vh, 12px)',
          }}
        >
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <motion.button
              key={digit}
              whileTap={{ scale: 0.92 }}
              onClick={() => handleKeyPress(digit)}
              style={{
                height: 'clamp(40px, 6.5vh, 50px)',
                borderRadius: '50%',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                background: 'rgba(255, 255, 255, 0.6)',
                backdropFilter: 'blur(10px)',
                fontSize: 'clamp(1rem, 2.2vh, 1.2rem)',
                fontWeight: 600,
                color: 'var(--color-text-main)',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {digit}
            </motion.button>
          ))}

          {/* Empty spacer */}
          <div />

          {/* 0 digit */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => handleKeyPress('0')}
            style={{
              height: 'clamp(40px, 6.5vh, 50px)',
              borderRadius: '50%',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              background: 'rgba(255, 255, 255, 0.6)',
              backdropFilter: 'blur(10px)',
              fontSize: 'clamp(1rem, 2.2vh, 1.2rem)',
              fontWeight: 600,
              color: 'var(--color-text-main)',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            0
          </motion.button>

          {/* Backspace button */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleDelete}
            style={{
              height: 'clamp(40px, 6.5vh, 50px)',
              borderRadius: '50%',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              background: 'rgba(255, 255, 255, 0.6)',
              backdropFilter: 'blur(10px)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Delete style={{ width: 'clamp(16px, 2.5vh, 20px)', height: 'clamp(16px, 2.5vh, 20px)' }} />
          </motion.button>
        </div>

        {/* Hint button */}
        <div style={{ marginTop: 'clamp(4px, 1vh, 8px)' }}>
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-gold-dark)',
                fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'underline',
              }}
            >
              <Sparkles size={14} /> Need a hint?
            </button>
          ) : (
            <p
              style={{
                fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)',
                color: 'var(--color-gold-dark)',
                background: 'rgba(212, 175, 55, 0.1)',
                padding: 'clamp(6px, 1.2vh, 8px) clamp(12px, 2vw, 16px)',
                borderRadius: '20px',
                display: 'inline-block',
              }}
            >
              {SURPRISE_CONFIG.passcodeHint}
            </p>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
