import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Quote } from 'lucide-react';
import { SURPRISE_CONFIG } from '../../data/surpriseData';

/**
 * Gift 3: Responsive Voice / Video Message Component
 */
export default function GiftMedia() {
  const { mediaSurprise } = SURPRISE_CONFIG;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      <h3
        className="font-display gold-shimmer"
        style={{ fontSize: 'var(--text-xl)', marginBottom: '4px', lineHeight: 1.3 }}
      >
        {mediaSurprise.title}
      </h3>
      <p style={{
        fontSize: 'var(--text-xs)',
        color: 'var(--color-text-muted)',
        marginBottom: 'clamp(14px, 3vw, 24px)',
      }}>
        {mediaSurprise.subtitle}
      </p>

      {/* Media Card */}
      <div
        className="glass-card"
        style={{
          padding: 'clamp(16px, 3.5vw, 28px)',
          borderRadius: 'clamp(16px, 3vw, 24px)',
          background: 'rgba(255, 255, 255, 0.78)',
          maxWidth: '480px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* Thumbnail */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(140px, 30vw, 200px)',
            borderRadius: 'clamp(12px, 2vw, 18px)',
            overflow: 'hidden',
            marginBottom: 'clamp(14px, 3vw, 24px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          }}
        >
          <img
            src={mediaSurprise.videoThumbnail}
            alt="Surprise Message"
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <button
              onClick={toggleAudio}
              style={{
                width: 'clamp(48px, 12vw, 64px)',
                height: 'clamp(48px, 12vw, 64px)',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37 0%, #E6C687 100%)',
                border: 'none',
                color: '#FFF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(212, 175, 55, 0.5)',
                transition: 'transform 0.2s ease',
              }}
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: '3px' }} />}
            </button>
          </div>
        </div>

        {/* Audio Waveform Animation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            height: '32px',
            marginBottom: 'clamp(12px, 2.5vw, 20px)',
          }}
        >
          {[...Array(14)].map((_, i) => (
            <motion.div
              key={i}
              animate={isPlaying ? { height: [6, Math.random() * 24 + 6, 6] } : { height: 6 }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.04 }}
              style={{
                width: '3px',
                background: 'var(--color-gold)',
                borderRadius: '4px',
              }}
            />
          ))}
        </div>

        {/* Audio Element */}
        <audio ref={audioRef} src={mediaSurprise.audioSample} onEnded={() => setIsPlaying(false)} />

        {/* Quote Card */}
        <div
          style={{
            background: 'rgba(245, 227, 231, 0.4)',
            borderLeft: '3px solid var(--color-gold)',
            padding: 'clamp(10px, 2vw, 14px) clamp(12px, 2.5vw, 18px)',
            borderRadius: '0 clamp(8px, 1.5vw, 12px) clamp(8px, 1.5vw, 12px) 0',
            textAlign: 'left',
          }}
        >
          <Quote size={16} color="var(--color-gold-dark)" style={{ marginBottom: '3px' }} />
          <p
            className="font-serif"
            style={{
              fontSize: 'var(--text-xs)',
              fontStyle: 'italic',
              color: 'var(--color-text-main)',
              lineHeight: 1.5,
            }}
          >
            {mediaSurprise.quote}
          </p>
        </div>
      </div>
    </div>
  );
}
