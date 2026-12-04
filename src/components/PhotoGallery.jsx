import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import PageContainer from './PageContainer';

/* ─────────────────────────────────────────────
   7 Unique Animation Presets (loop after 7)
   ────────────────────────────────────────────── */
const ANIMATION_PRESETS = [
  {
    name: 'Fly Through',
    emoji: '✈️',
    initial: { opacity: 0, scale: 0.3, z: -800, rotateY: -25 },
    animate: { opacity: 1, scale: 1, z: 0, rotateY: 0 },
    exit: { opacity: 0, scale: 1.3, z: 400, rotateY: 15 },
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
  {
    name: 'Cinematic',
    emoji: '🎬',
    initial: { opacity: 0, scale: 1.25, filter: 'blur(18px) brightness(1.6)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' },
    exit: { opacity: 0, scale: 0.92, filter: 'blur(12px) brightness(0.5)' },
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  {
    name: 'Dream Zoom',
    emoji: '🔍',
    initial: { opacity: 0, scale: 2.5, rotate: 6 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 0.4, rotate: -6 },
    transition: { duration: 1.0, ease: [0.34, 1.56, 0.64, 1] },
  },
  {
    name: 'Smooth Slide',
    emoji: '💨',
    initial: { opacity: 0, x: 350, y: 40, skewX: -8 },
    animate: { opacity: 1, x: 0, y: 0, skewX: 0 },
    exit: { opacity: 0, x: -350, y: -40, skewX: 8 },
    transition: { duration: 0.9, ease: [0.25, 1, 0.5, 1] },
  },
  {
    name: 'Soft Rotate',
    emoji: '🌸',
    initial: { opacity: 0, rotate: -18, scale: 0.7, y: 80 },
    animate: { opacity: 1, rotate: 0, scale: 1, y: 0 },
    exit: { opacity: 0, rotate: 18, scale: 0.7, y: -80 },
    transition: { duration: 1.0, ease: [0.37, 0, 0.63, 1] },
  },
  {
    name: '3D Flip',
    emoji: '🪄',
    initial: { opacity: 0, rotateY: -90, scale: 0.85 },
    animate: { opacity: 1, rotateY: 0, scale: 1 },
    exit: { opacity: 0, rotateY: 90, scale: 0.85 },
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  },
  {
    name: 'Fly + Depth',
    emoji: '💫',
    initial: { opacity: 0, y: -200, scale: 0.5, rotateX: 45 },
    animate: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
    exit: { opacity: 0, y: 200, scale: 0.5, rotateX: -45 },
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
];

/**
 * Full-Screen Photo Gallery — Fly-Through Style
 * Each photo gets its own unique animation, looping after 7.
 * Auto-advances every 2.8 s · Previous / Next buttons · Mobile swipe
 */
export default function PhotoGallery({ onProceed }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [loopCount, setLoopCount] = useState(0);
  const [hasLooped, setHasLooped] = useState(false);
  const timerRef = useRef(null);
  const touchStartRef = useRef(null);
  const touchEndRef = useRef(null);
  const containerRef = useRef(null);

  const slides = SURPRISE_CONFIG.gallery;
  const currentSlide = slides[currentIndex];
  const animPreset = ANIMATION_PRESETS[currentIndex % ANIMATION_PRESETS.length];

  /* ── Navigation helpers ── */
  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => {
      const next = (prev + 1) % slides.length;
      if (next === 0) {
        setLoopCount((c) => c + 1);
        setHasLooped(true);
      }
      return next;
    });
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  /* ── Auto-play timer (2.8 s) ── */
  useEffect(() => {
    timerRef.current = setTimeout(goNext, 2800);
    return () => clearTimeout(timerRef.current);
  }, [currentIndex, goNext]);

  /* ── Mobile swipe ── */
  const handleTouchStart = (e) => {
    touchStartRef.current = e.targetTouches[0].clientX;
    touchEndRef.current = null;
  };
  const handleTouchMove = (e) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;
    const diff = touchStartRef.current - touchEndRef.current;
    const THRESHOLD = 50;
    if (Math.abs(diff) > THRESHOLD) {
      clearTimeout(timerRef.current);
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartRef.current = null;
    touchEndRef.current = null;
  };

  /* ── Build framer-motion variants based on direction ── */
  const getVariants = () => {
    const preset = animPreset;
    return {
      initial: direction >= 0 ? preset.initial : preset.exit,
      animate: preset.animate,
      exit: direction >= 0 ? preset.exit : preset.initial,
    };
  };

  const variants = getVariants();

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.8, x: 120, rotateY: 15, filter: 'blur(12px)' }}
      animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.15, z: 200, filter: 'blur(14px)' }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 20,
        background: '#0c0a10',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* ── Top Banner: "Wait for all photos to finish... more is waiting! ✨" ── */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        style={{
          position: 'absolute',
          top: 'clamp(14px, 3vh, 28px)',
          zIndex: 30,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: 'clamp(8px, 1.3vh, 12px) clamp(18px, 3.5vw, 28px)',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        }}>
          <span style={{ fontSize: 'clamp(1rem, 2vh, 1.2rem)' }}>⏳</span>
          <span style={{
            fontSize: 'clamp(0.82rem, 1.8vh, 0.96rem)',
            fontWeight: 600,
            color: '#FFFFFF',
            letterSpacing: '0.4px',
          }}>
            Wait for all photos to complete... more surprises are waiting! ✨🎁
          </span>
        </div>
        {SURPRISE_CONFIG.galleryLine && (
          <p style={{
            fontSize: 'clamp(0.82rem, 1.9vh, 1rem)',
            fontWeight: 500,
            fontStyle: 'italic',
            color: '#F4E7B8',
            letterSpacing: '0.4px',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.7)',
            padding: '0 16px',
          }}>
            {SURPRISE_CONFIG.galleryLine}
          </p>
        )}
      </motion.div>

      {/* ── Main Slideshow Area ── */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1200px',
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${loopCount}-${currentIndex}`}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={animPreset.transition}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Blurred background */}
            <div
              style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '100%', height: '100%',
                backgroundImage: `url(${currentSlide.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(40px) brightness(0.3) saturate(1.4)',
                transform: 'scale(1.15)',
              }}
            />

            {/* Foreground photo frame */}
            <div
              style={{
                position: 'relative',
                maxHeight: 'clamp(40vh, 56vh, 65vh)',
                maxWidth: '85vw',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: `
                  0 30px 80px rgba(0,0,0,0.6),
                  0 0 0 1px rgba(255,255,255,0.1),
                  0 0 60px rgba(180, 130, 255, 0.15)
                `,
                border: '1.5px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <img
                src={currentSlide.url}
                alt={currentSlide.caption || `Photo ${currentIndex + 1}`}
                draggable={false}
                style={{
                  maxHeight: 'clamp(40vh, 56vh, 65vh)',
                  maxWidth: '85vw',
                  objectFit: 'contain',
                  display: 'block',
                  userSelect: 'none',
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* ── Bottom: Prev / Next buttons + dots ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: hasLooped ? 'clamp(80px, 14vh, 120px)' : 'clamp(24px, 5vh, 48px)',
          zIndex: 30,
          textAlign: 'center',
          transition: 'bottom 0.5s ease',
        }}
      >
        {/* Dot indicators */}
        <div style={{
          display: 'flex',
          gap: '6px',
          justifyContent: 'center',
          marginBottom: '14px',
        }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                clearTimeout(timerRef.current);
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              style={{
                width: i === currentIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '100px',
                border: 'none',
                background: i === currentIndex
                  ? 'linear-gradient(135deg, #c084fc, #818cf8)'
                  : 'rgba(255,255,255,0.2)',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: 0,
              }}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>

        {/* Previous / Next buttons in one row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
        }}>
          <button
            onClick={() => { clearTimeout(timerRef.current); goPrev(); }}
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50px',
              padding: 'clamp(7px, 1.2vh, 10px) clamp(18px, 3vw, 28px)',
              color: '#fff',
              fontSize: 'clamp(0.72rem, 1.5vh, 0.85rem)',
              fontWeight: 600,
              letterSpacing: '0.5px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            ← Previous
          </button>
          <button
            onClick={() => { clearTimeout(timerRef.current); goNext(); }}
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50px',
              padding: 'clamp(7px, 1.2vh, 10px) clamp(18px, 3vw, 28px)',
              color: '#fff',
              fontSize: 'clamp(0.72rem, 1.5vh, 0.85rem)',
              fontWeight: 600,
              letterSpacing: '0.5px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            Next →
          </button>
        </div>
      </motion.div>

      {/* ── "Open Surprise Gifts" button — after first full loop ── */}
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
