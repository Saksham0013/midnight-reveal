import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mic, MicOff, Wind, ArrowRight } from 'lucide-react';
import { useMicBlowDetector } from '../hooks/useMicBlowDetector';
import PageContainer from './PageContainer';

/**
 * 3D CSS Birthday Cake Component with Web Audio API Mic Blow Detection
 */
export default function BirthdayCake({ onProceed }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const handleExtinguish = () => {
    if (!candlesLit) return;

    setCandlesLit(false);
    setShowSmoke(true);
    setWishMade(true);

    // Launch celebratory confetti burst!
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F5E3E7', '#E6DCF5', '#FFFFFF', '#FFB703'],
    });

    // Second wave confetti
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#D4AF37', '#E6C687', '#E5D9F2'],
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#D4AF37', '#E6C687', '#E5D9F2'],
      });
    }, 350);

    setTimeout(() => setShowSmoke(false), 2000);
  };

  const { isListening, micPermissionDenied, blowIntensity, startListening } =
    useMicBlowDetector({
      onBlowExtinguish: handleExtinguish,
      isEnabled: candlesLit,
    });

  useEffect(() => {
    // Attempt auto starting mic listener
    startListening();
  }, [startListening]);

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7 }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '620px',
          padding: 'clamp(20px, 4vh, 44px) clamp(16px, 4vw, 30px)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Title */}
        <h2 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.5rem, 4vh, 2.2rem)', marginBottom: 'clamp(4px, 1vh, 6px)' }}>
          {wishMade ? 'Your Wish Is Made! ✨' : 'Blow Out The Candles! 🎂'}
        </h2>
        <p style={{ fontSize: 'clamp(0.8rem, 2vh, 0.95rem)', color: 'var(--color-text-muted)', marginBottom: 'clamp(16px, 3vh, 36px)' }}>
          {wishMade
            ? 'The candles are blown, magic is in the air...'
            : 'Blow softly into your microphone 🎤 or tap the blow button below!'}
        </p>

        {/* 3D Realistic Layered Birthday Cake wrapper with scale mapping */}
        <div
          style={{
            position: 'relative',
            width: '260px',
            height: '240px',
            margin: '0 auto clamp(16px, 3.5vh, 40px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            transform: 'scale(clamp(0.7, 32vh / 240px, 1.0))',
            transformOrigin: 'bottom center',
          }}
        >
          {/* Candles (3 Candles) */}
          <div
            style={{
              display: 'flex',
              gap: '30px',
              position: 'absolute',
              top: '10px',
              zIndex: 3,
            }}
          >
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  width: '10px',
                  height: '42px',
                  background: 'linear-gradient(to right, #FFF4D2 0%, #D4AF37 50%, #FFF4D2 100%)',
                  borderRadius: '3px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                }}
              >
                {/* Wick */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '4px',
                    width: '2px',
                    height: '6px',
                    background: '#333',
                  }}
                />

                {/* Flame */}
                {candlesLit && (
                  <div className="flame">
                    <div className="flame-inner" />
                  </div>
                )}

                {/* Smoke Puff */}
                {showSmoke && <div className="smoke" />}
              </div>
            ))}
          </div>

          {/* Top Cake Layer */}
          <div
            style={{
              width: '150px',
              height: '65px',
              background: 'linear-gradient(135deg, #F5E3E7 0%, #FAF8F5 50%, #E8BFCA 100%)',
              borderRadius: '16px 16px 8px 8px',
              border: '2px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 8px 20px rgba(180, 140, 160, 0.25)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Frosting Drips */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '18px',
                background: '#FFFFFF',
                borderRadius: '16px 16px 10px 10px',
                boxShadow: '0 3px 6px rgba(0,0,0,0.05)',
              }}
            />
            {/* Gold Pearl Accents */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                position: 'absolute',
                bottom: '8px',
                width: '100%',
                padding: '0 10px',
              }}
            >
              {[...Array(6)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--color-gold)',
                    boxShadow: '0 0 4px var(--color-gold)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Cake Layer */}
          <div
            style={{
              width: '220px',
              height: '85px',
              background: 'linear-gradient(135deg, #E6DCF5 0%, #FAF8F5 50%, #D0BBE5 100%)',
              borderRadius: '18px 18px 12px 12px',
              border: '2px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 12px 30px rgba(180, 140, 160, 0.3)',
              position: 'relative',
              zIndex: 1,
              marginTop: '-10px',
            }}
          >
            {/* Frosting Layer */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '22px',
                background: '#FFFFFF',
                borderRadius: '18px 18px 12px 12px',
              }}
            />
            {/* Decorative Gold Ribbon */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: 0,
                right: 0,
                height: '6px',
                background: 'linear-gradient(90deg, #D4AF37, #FFF4D2, #D4AF37)',
              }}
            />
          </div>

          {/* Stand Plate */}
          <div
            style={{
              width: '260px',
              height: '18px',
              background: 'linear-gradient(to right, #FFFFFF, #FAF8F5, #FFFFFF)',
              border: '1px solid var(--color-gold)',
              borderRadius: '50px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              marginTop: '-6px',
            }}
          />
        </div>

        {/* Mic Listener Visualizer & Controls */}
        {candlesLit && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'clamp(10px, 2vh, 16px)',
              width: '100%',
              maxWidth: '360px',
            }}
          >
            {/* Mic Indicator */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.7)',
                padding: 'clamp(6px, 1.2vh, 8px) clamp(12px, 2.5vw, 18px)',
                borderRadius: '30px',
                fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
              }}
            >
              {isListening ? (
                <>
                  <Mic style={{ width: 'clamp(14px, 1.8vh, 16px)', height: 'clamp(14px, 1.8vh, 16px)' }} color="var(--color-gold-dark)" className="pulse-glow" />
                  <span style={{ color: 'var(--color-text-main)', fontWeight: 500 }}>
                    Listening for your blow...
                  </span>
                </>
              ) : (
                <>
                  <MicOff style={{ width: 'clamp(14px, 1.8vh, 16px)', height: 'clamp(14px, 1.8vh, 16px)' }} color="var(--color-text-muted)" />
                  <span style={{ color: 'var(--color-text-muted)' }}>Mic optional</span>
                </>
              )}
            </div>

            {/* Mic Level Bar if listening */}
            {isListening && (
              <div
                style={{
                  width: '100%',
                  height: 'clamp(6px, 1vh, 8px)',
                  background: 'rgba(0,0,0,0.06)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${blowIntensity}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #D4AF37, #FFB703)',
                    transition: 'width 0.1s ease',
                  }}
                />
              </div>
            )}

            {/* Manual Blow / Extinguish Button */}
            <button className="btn-secondary" onClick={handleExtinguish} style={{ padding: 'clamp(8px, 1.8vh, 12px) clamp(16px, 4vw, 24px)', fontSize: 'clamp(0.8rem, 2vh, 0.9rem)' }}>
              <Wind style={{ width: 'clamp(16px, 1.8vh, 18px)', height: 'clamp(16px, 1.8vh, 18px)' }} color="var(--color-gold-dark)" />
              Tap to Blow Candles 💨
            </button>
          </div>
        )}

        {/* Wish Granted CTA */}
        {wishMade && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ marginTop: '10px' }}
          >
            <button className="btn-luxe pulse-glow" onClick={onProceed} style={{ padding: 'clamp(10px, 2vh, 14px) clamp(24px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
              Enter Photo Gallery <ArrowRight style={{ width: 'clamp(16px, 1.8vh, 18px)', height: 'clamp(16px, 1.8vh, 18px)' }} />
            </button>
          </motion.div>
        )}
      </div>
    </PageContainer>
  );
}
