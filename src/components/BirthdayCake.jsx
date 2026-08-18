import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Wind, ArrowRight } from 'lucide-react';
import PageContainer from './PageContainer';

/**
 * 3D CSS Birthday Cake Component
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

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.65, rotateX: 35, y: 120, filter: 'blur(12px)' }}
      animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.25, rotateX: -20, y: -80, filter: 'blur(10px)' }}
      transition={{ duration: 1.05, ease: [0.34, 1.3, 0.64, 1] }}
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
            : 'Tap the blow button below to make a wish! 🎂'}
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

        {/* Blow Candles Button */}
        {candlesLit && (
          <button className="btn-secondary" onClick={handleExtinguish} style={{ padding: 'clamp(8px, 1.8vh, 12px) clamp(16px, 4vw, 24px)', fontSize: 'clamp(0.8rem, 2vh, 0.9rem)' }}>
            <Wind style={{ width: 'clamp(16px, 1.8vh, 18px)', height: 'clamp(16px, 1.8vh, 18px)' }} color="var(--color-gold-dark)" />
            Tap to Blow Candles 💨
          </button>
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
