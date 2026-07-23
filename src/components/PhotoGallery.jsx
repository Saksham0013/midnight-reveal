import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import PageContainer from './PageContainer';

/**
 * Full-Screen Photo Gallery Component (Auto Slideshow 2.6s)
 * Photos loop infinitely. The "Open Surprise Gifts" button appears
 * once all photos have been shown at least once.
 */
export default function PhotoGallery({ onProceed }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loopCount, setLoopCount]       = useState(0);  // increments each full loop
  const [hasLooped, setHasLooped]       = useState(false); // true after first full cycle
  const timerRef = useRef(null);

  const slides = SURPRISE_CONFIG.gallery;
  const currentSlide = slides[currentIndex];

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      // Completed one full loop
      if (nextIndex === 0) {
        setLoopCount((c) => c + 1);
        setHasLooped(true);
      }
      setCurrentIndex(nextIndex);
    }, 2600); // 2.6 seconds per slide

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex, slides.length]);

  return (
    <PageContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 20,
        background: '#1A161C',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Top Banner Message: "Wait... the surprise isn't over yet ❤️" */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          position: 'absolute',
          top: 'clamp(12px, 3vh, 24px)',
          zIndex: 30,
          background: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          padding: 'clamp(6px, 1.2vh, 10px) clamp(16px, 3vw, 24px)',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Heart style={{ width: 'clamp(12px, 2vh, 16px)', height: 'clamp(12px, 2vh, 16px)' }} color="#E8BFCA" fill="#E8BFCA" className="pulse-glow" />
        <span
          style={{
            fontSize: 'clamp(0.75rem, 1.8vh, 0.95rem)',
            fontWeight: 600,
            color: '#FFFFFF',
            letterSpacing: '0.5px',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          Wait... the surprise isn't over yet ❤️
        </span>
      </motion.div>

      {/* Main Fullscreen Photo Slideshow with Crossfade */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${loopCount}-${currentIndex}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Background blurred backdrop */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${currentSlide.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(35px) brightness(0.4)',
                transform: 'scale(1.1)',
              }}
            />

            {/* Foreground High Quality Frame */}
            <div
              style={{
                position: 'relative',
                maxHeight: 'clamp(40vh, 56vh, 65vh)',
                maxWidth: '85vw',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(212, 175, 55, 0.25)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              <img
                src={currentSlide.url}
                alt={currentSlide.caption}
                style={{
                  maxHeight: 'clamp(40vh, 56vh, 65vh)',
                  maxWidth: '85vw',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* "Open Surprise Gifts" button — revealed once all photos have been seen */}
      <AnimatePresence>
        {hasLooped && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{
              position: 'absolute',
              bottom: 'clamp(20px, 4vh, 36px)',
              zIndex: 35,
            }}
          >
            <button className="btn-luxe pulse-glow" onClick={onProceed} style={{ padding: 'clamp(10px, 1.8vh, 14px) clamp(24px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
              <Gift size={18} /> Open Surprise Gifts 🎁
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}
