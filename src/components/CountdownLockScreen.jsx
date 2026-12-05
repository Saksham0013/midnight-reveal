import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DoorOpenAnimation from './DoorOpenAnimation';
import './LockScreen.css';

/* ─── Target unlock date: 7 December 2026, 12:00 AM NPT (Nepal Time) ─── */
const UNLOCK_DATE = new Date('2026-12-07T00:00:00+05:45');

/* ─── Romantic / Flirty / Funny Hinglish Lines ─── */
const HINGLISH_LINES = [
  "Kuch khaas hone wala hai... bas thodi si patience rakh! 🌙✨",
  "Tera intezaar hi sabse pyaara tha... ab aur thoda! 💕",
  "Jab milenge toh dil thham jaayega 😍🌹",
  "Tu special hai, isliye special din ka wait kar! 🎉",
  "Ek din aayega jab sab kuch sense karega 💫",
  "Abhi nahi... lekin bohot jald! 😏🔐",
  "Yeh countdown sirf time nahi, dil ki dhadkan bhi hai 💓",
  "Chhupa ke rakha hai sabse khaas tohfa tera liye 🎁✨",
  "Mushkil hai wait karna, jaanta hoon... par worth it hoga! 😘",
  "Itna cute surprise, deserve toh karta hai na thoda intezaar? 🌸",
  "Countdown chal raha hai, dil bhi dhadak raha hai... dono tera liye! 💘",
  "Koi nahi bata sakta kitna special hai yeh din... dekh lena khud! 🌟",
  "Tujhe itna pasand aayega yeh, ke tu mujhe hug kar lega seedha! 🤗",
  "Abhi? Nahi. Thodi der mein? Bilkul! Hamesha? Haan! 💍",
  "Lock screen dekh ke bore ho gaye? Sahi hai, main bhi tera wait kar raha hoon! 😂",
  "Duniya mein best cheezein wait karwaati hain... tu bhi ek hai! 🥰",
  "Teri yaad mein yeh stars bhi thamm gaye hain... ⭐",
  "Surprise itna bada hai ke khud excited hoon main! 🎊",
  "Yeh raat khatam hogi aur ek nayi kahani shuru hogi! 🌅",
  "Dil ka darwaza tab khulega jab waqt ka lock hoga! 🗝️💖",
  "Mere dil mein tere liye bohot kuch hai... thoda wait aur! 🌹",
  "Tu nahi jaanta na, kitna soch ke banaya hai yeh sab tera liye! 🫶",
  "Countdown timer dekh ke pagal mat ho jaana! 😅⏰",
  "Yeh stars tujhe dekh ke bhi jhilmilate hain! ✨🌌",
  "Tere muskurane ka wait hai abhi... bas aur thodi der! 😊",
];

/* ─── Utility: compute time left ─── */
function getTimeLeft() {
  const diff = UNLOCK_DATE - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds, done: false };
}

/* ─── Stars array (generated once) ─── */
const STARS = Array.from({ length: 140 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 5,
  dur: Math.random() * 3 + 2,
}));

/* ─── Fireflies ─── */
const FIREFLIES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 8,
  dur: Math.random() * 4 + 3,
  size: Math.random() * 5 + 3,
}));

/* ─── Floating Hearts ─── */
const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 12,
  dur: Math.random() * 6 + 8,
  size: Math.random() * 14 + 8,
  emoji: ['💕', '💖', '💗', '💓', '🌹', '✨', '💫', '🌸'][Math.floor(Math.random() * 8)],
}));

/* ─── Shooting Stars ─── */
const SHOOTING_STARS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  delay: i * 3.5 + Math.random() * 2,
  top: Math.random() * 40 + 5,
  left: Math.random() * 60 + 5,
}));

/* ─── Flip-card digit ─── */
function FlipDigit({ value, label }) {
  const [displayVal, setDisplayVal] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (value !== prevRef.current) {
      setFlipping(true);
      setTimeout(() => {
        setDisplayVal(value);
        setFlipping(false);
        prevRef.current = value;
      }, 300);
    }
  }, [value]);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="ls-flip-unit">
      <div className={`ls-flip-card ${flipping ? 'ls-flipping' : ''}`}>
        <span className="ls-digit">{pad(displayVal)}</span>
      </div>
      <span className="ls-flip-label">{label}</span>
    </div>
  );
}

/* ─── Main CountdownLockScreen ─── */
export default function CountdownLockScreen({ onUnlock }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [lineIdx, setLineIdx] = useState(0);
  const [lineVisible, setLineVisible] = useState(true);
  const [showDoor, setShowDoor] = useState(false);
  const [particles, setParticles] = useState([]);
  const particleRef = useRef(0);

  /* ── countdown tick ── */
  useEffect(() => {
    const tl = getTimeLeft();
    setTimeLeft(tl);
    if (tl.done) {
      setShowDoor(true);
      return;
    }
    setShowDoor(false);

    const id = setInterval(() => {
      const current = getTimeLeft();
      setTimeLeft(current);
      if (current.done) {
        clearInterval(id);
        setTimeout(() => setShowDoor(true), 500);
      }
    }, 1000);
    return () => clearInterval(id);
  }, []);

  /* ── rotate Hinglish lines ── */
  useEffect(() => {
    const id = setInterval(() => {
      setLineVisible(false);
      setTimeout(() => {
        setLineIdx((p) => (p + 1) % HINGLISH_LINES.length);
        setLineVisible(true);
      }, 500);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  /* ── sparkle burst on click ── */
  const addSparkle = useCallback((e) => {
    const id = particleRef.current++;
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    setParticles((p) => [...p, { id, x, y }]);
    setTimeout(() => setParticles((p) => p.filter((sp) => sp.id !== id)), 1200);
  }, []);

  if (showDoor) {
    return <DoorOpenAnimation onComplete={onUnlock} />;
  }

  return (
    <motion.div
      className="ls-root"
      onClick={addSparkle}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.15, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >

      {/* ── Night sky gradient ── */}
      <div className="ls-sky" />

      {/* ── Nebula blobs ── */}
      <div className="ls-nebula ls-nebula-1" />
      <div className="ls-nebula ls-nebula-2" />
      <div className="ls-nebula ls-nebula-3" />

      {/* ── Stars ── */}
      {STARS.map((s) => (
        <div
          key={s.id}
          className="ls-star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      {/* ── Shooting Stars ── */}
      {SHOOTING_STARS.map((ss) => (
        <div
          key={ss.id}
          className="ls-shooting-star"
          style={{
            top: `${ss.top}%`,
            left: `${ss.left}%`,
            animationDelay: `${ss.delay}s`,
            animationDuration: '3s',
          }}
        />
      ))}

      {/* ── Fireflies ── */}
      {FIREFLIES.map((f) => (
        <div
          key={f.id}
          className="ls-firefly"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.dur}s`,
          }}
        />
      ))}

      {/* ── Floating Hearts / Emojis ── */}
      {HEARTS.map((h) => (
        <div
          key={h.id}
          className="ls-heart"
          style={{
            left: `${h.x}%`,
            fontSize: `${h.size}px`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.dur}s`,
          }}
        >
          {h.emoji}
        </div>
      ))}

      {/* ── Click sparkles ── */}
      {particles.map((sp) => (
        <div
          key={sp.id}
          className="ls-click-burst"
          style={{ left: `${sp.x}%`, top: `${sp.y}%` }}
        >
          {['✨', '💫', '⭐', '🌟'].map((e, i) => (
            <span key={i} className="ls-burst-particle" style={{ '--angle': `${i * 90}deg` }}>{e}</span>
          ))}
        </div>
      ))}

      {/* ── Moon ── */}
      <div className="ls-moon">
        <div className="ls-moon-glow" />
        🌙
      </div>

      {/* ── Content Card ── */}
      <motion.div
        className="ls-card"
        initial={{ opacity: 0, y: 40, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Lock icon pulse */}
        <motion.div
          className="ls-lock-icon"
          animate={{ scale: [1, 1.08, 1], boxShadow: ['0 0 20px rgba(212,175,55,0.3)', '0 0 40px rgba(212,175,55,0.6)', '0 0 20px rgba(212,175,55,0.3)'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🔐
        </motion.div>

        {/* Title */}
        <motion.h1
          className="ls-title font-display gold-shimmer"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Something Magical Awaits
        </motion.h1>

        <motion.p
          className="ls-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Unlocks on <span className="ls-date-highlight">07 December 2026 · Midnight (Nepal Time)</span>
        </motion.p>

        {/* Countdown Digits */}
        <motion.div
          className="ls-countdown-row"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <FlipDigit value={timeLeft.days} label="Days" />
          <span className="ls-colon">:</span>
          <FlipDigit value={timeLeft.hours} label="Hours" />
          <span className="ls-colon">:</span>
          <FlipDigit value={timeLeft.minutes} label="Minutes" />
          <span className="ls-colon">:</span>
          <FlipDigit value={timeLeft.seconds} label="Seconds" />
        </motion.div>

        {/* Progress bar (visual shimmer) */}
        <div className="ls-progress-bar">
          <div className="ls-progress-fill" />
        </div>

        {/* Rotating Hinglish Lines */}
        <div className="ls-quotes-area">
          <AnimatePresence mode="wait">
            {lineVisible && (
              <motion.p
                key={lineIdx}
                className="ls-hinglish-line"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {HINGLISH_LINES[lineIdx]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Decorative bottom sparkles */}
        <div className="ls-sparkle-row">
          {['✨', '💕', '🌙', '💫', '🌸', '✨'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [-3, 3, -3], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
              style={{ fontSize: '1.1rem' }}
            >
              {e}
            </motion.span>
          ))}
        </div>

        <p className="ls-hint-text">Click anywhere for sparkles ✨</p>
      </motion.div>

      {/* Ambient bottom glow */}
      <div className="ls-bottom-glow" />
    </motion.div>
  );
}
