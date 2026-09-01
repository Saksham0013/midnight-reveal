import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Film } from 'lucide-react';

/**
 * Gift 4: Special Video Message — streams from /video.mp4 in the public folder.
 * Fully responsive: mobile, tablet, laptop.
 */
const VIDEO_SRC = '/video.mp4';
const VIDEO_FILE_NAME = 'special-video-gift.mp4';

// Background-music helpers
const bgPause = () => document.dispatchEvent(new Event('bgmusic:pause'));
const bgResume = () => document.dispatchEvent(new Event('bgmusic:resume'));

export default function GiftVideo() {
  const videoRef = useRef(null);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = VIDEO_SRC;
    a.download = VIDEO_FILE_NAME;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      {/* ── Title ── */}
      <h3
        className="font-display gold-shimmer"
        style={{ fontSize: 'var(--text-xl)', marginBottom: '4px', lineHeight: 1.3 }}
      >
        🎬 Special Video Gift
      </h3>
      <p
        style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-muted)',
          marginBottom: 'clamp(14px, 3vw, 24px)',
        }}
      >
        A personal video message — just for you 💝
      </p>

      {/* ── Card ── */}
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          padding: 'clamp(14px, 3vw, 26px)',
          borderRadius: 'clamp(16px, 3vw, 24px)',
          background: 'rgba(255, 255, 255, 0.82)',
          maxWidth: '560px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* ── 16 / 9 Video Player ── */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 'clamp(12px, 2vw, 18px)',
            overflow: 'hidden',
            marginBottom: 'clamp(12px, 2.5vw, 20px)',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.20)',
            background: '#000',
          }}
        >
          {/* Decorative glow ring */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'inherit',
              boxShadow: 'inset 0 0 0 2px rgba(212,175,55,0.35)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            controls
            playsInline
            preload="auto"
            onPlay={bgPause}
            onPause={bgResume}
            onEnded={bgResume}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        {/* ── Video label ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            marginBottom: 'clamp(14px, 2.5vw, 20px)',
          }}
        >
          <Film size={14} color="var(--color-gold-dark)" />
          <p
            style={{
              fontSize: 'clamp(0.7rem, 1.5vw, 0.78rem)',
              color: 'var(--color-text-muted)',
            }}
          >
            video.mp4 &nbsp;·&nbsp; Your Special Surprise 🎁
          </p>
        </div>

        {/* ── Download Button ── */}
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(212,175,55,0.55)' }}
          whileTap={{ scale: 0.96 }}
          onClick={handleDownload}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #D4AF37 0%, #E6C687 50%, #D4AF37 100%)',
            backgroundSize: '200% 200%',
            color: '#FFF',
            border: 'none',
            borderRadius: '999px',
            padding: 'clamp(10px, 2.2vw, 14px) clamp(22px, 5vw, 36px)',
            fontSize: 'clamp(0.82rem, 2vw, 0.94rem)',
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 6px 22px rgba(212,175,55,0.45)',
            letterSpacing: '0.02em',
            transition: 'box-shadow 0.2s ease',
          }}
        >
          <Download size={18} />
          Download Video
        </motion.button>
      </motion.div>
    </div>
  );
}
