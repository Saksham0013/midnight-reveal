import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Cinematic Door-Opening Animation
 * Triggered when countdown reaches zero → then reveals passcode screen.
 */
export default function DoorOpenAnimation({ onComplete }) {
  const [phase, setPhase] = useState('rumble'); // rumble → open → reveal → done
  const audioCtxRef = useRef(null);

  /* ── synthesize a cinematic "reveal" sound using Web Audio ── */
  useEffect(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;

      const playRevealSound = () => {
        // Deep rumble
        const rumble = ctx.createOscillator();
        const rumbleGain = ctx.createGain();
        rumble.type = 'sine';
        rumble.frequency.setValueAtTime(40, ctx.currentTime);
        rumble.frequency.linearRampToValueAtTime(80, ctx.currentTime + 1.5);
        rumbleGain.gain.setValueAtTime(0.3, ctx.currentTime);
        rumbleGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
        rumble.connect(rumbleGain);
        rumbleGain.connect(ctx.destination);
        rumble.start();
        rumble.stop(ctx.currentTime + 2);

        // Rising cinematic swell
        const swell = ctx.createOscillator();
        const swellGain = ctx.createGain();
        swell.type = 'triangle';
        swell.frequency.setValueAtTime(220, ctx.currentTime + 0.5);
        swell.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 2.5);
        swellGain.gain.setValueAtTime(0, ctx.currentTime + 0.5);
        swellGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 1.5);
        swellGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 3.5);
        swell.connect(swellGain);
        swellGain.connect(ctx.destination);
        swell.start(ctx.currentTime + 0.5);
        swell.stop(ctx.currentTime + 3.5);

        // Magical chime
        [523, 659, 784, 1047].forEach((freq, i) => {
          const osc  = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, ctx.currentTime + 1.5 + i * 0.18);
          gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.6 + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.8 + i * 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + 1.5 + i * 0.18);
          osc.stop(ctx.currentTime + 3.2 + i * 0.18);
        });
      };

      playRevealSound();
    } catch (e) {
      // Audio not supported, skip gracefully
    }

    // Phase timeline
    const t1 = setTimeout(() => setPhase('open'),   800);
    const t2 = setTimeout(() => setPhase('reveal'),  2200);
    const t3 = setTimeout(() => setPhase('done'),    4000);
    const t4 = setTimeout(() => onComplete(),        4800);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      try { audioCtxRef.current?.close(); } catch(_) {}
    };
  }, []); // eslint-disable-line

  /* ── Gold particle burst array ── */
  const burst = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    angle: (i / 30) * 360,
    dist:  60 + Math.random() * 80,
    emoji: ['✨','💫','⭐','🌟','💕','🌸'][i % 6],
  }));

  return (
    <div className="door-root">

      {/* Dark cinematic background */}
      <motion.div
        className="door-bg"
        animate={phase === 'reveal' || phase === 'done'
          ? { background: 'radial-gradient(ellipse at center, #1a0a2e 0%, #0a0015 100%)' }
          : {}}
        transition={{ duration: 1.5 }}
      />

      {/* ── Rumble: screen shake ── */}
      <motion.div
        style={{ width: '100%', height: '100%', position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        animate={phase === 'rumble' ? {
          x: [0, -6, 6, -4, 4, 0],
          y: [0, -4, 4, -2, 2, 0],
        } : {}}
        transition={{ duration: 0.6, repeat: phase === 'rumble' ? Infinity : 0, ease: 'easeInOut' }}
      >
        {/* ── The Door ── */}
        <AnimatePresence>
          {(phase === 'rumble' || phase === 'open') && (
            <div className="door-scene">
              {/* Door frame */}
              <motion.div
                className="door-frame"
                animate={phase === 'open' ? { boxShadow: '0 0 80px rgba(212,175,55,0.9), 0 0 160px rgba(212,175,55,0.4)' } : {}}
                transition={{ duration: 0.8 }}
              >
                {/* Left door panel */}
                <motion.div
                  className="door-panel door-left"
                  animate={phase === 'open' ? { rotateY: -110, x: '-20px' } : {}}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="door-panel-detail" />
                  <div className="door-knob door-knob-right" />
                </motion.div>

                {/* Light burst from center */}
                <AnimatePresence>
                  {phase === 'open' && (
                    <motion.div
                      className="door-light-burst"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 1, 0.8], scale: [0, 1.5, 2] }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  )}
                </AnimatePresence>

                {/* Right door panel */}
                <motion.div
                  className="door-panel door-right"
                  animate={phase === 'open' ? { rotateY: 110, x: '20px' } : {}}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="door-panel-detail" />
                  <div className="door-knob door-knob-left" />
                </motion.div>
              </motion.div>

              {/* Door step / floor reflection */}
              <div className="door-step" />
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Reveal: Gold particle burst ── */}
      <AnimatePresence>
        {(phase === 'reveal' || phase === 'done') && (
          <motion.div
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {burst.map((p) => (
              <motion.div
                key={p.id}
                className="door-burst-particle"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                animate={{
                  x: Math.cos((p.angle * Math.PI) / 180) * p.dist,
                  y: Math.sin((p.angle * Math.PI) / 180) * p.dist,
                  opacity: 0,
                  scale: [0, 1.5, 0],
                }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: Math.random() * 0.3 }}
              >
                {p.emoji}
              </motion.div>
            ))}

            {/* Central glow message */}
            <motion.div
              className="door-reveal-msg"
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="door-reveal-glow" />
              <span className="door-reveal-icon">🔓</span>
              <h2 className="door-reveal-title font-display gold-shimmer">The Wait Is Over!</h2>
              <p className="door-reveal-sub">Tera surprise unlock ho gaya... 🎊</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vignette */}
      <div className="door-vignette" />
    </div>
  );
}
