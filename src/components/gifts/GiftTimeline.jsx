import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { SURPRISE_CONFIG } from '../../data/surpriseData';

/**
 * Gift 2: Responsive Memory Timeline Component
 */
export default function GiftTimeline() {
  const { timeline } = SURPRISE_CONFIG;

  return (
    <div style={{ width: '100%' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(16px, 3vw, 28px)' }}>
        <h3
          className="font-display gold-shimmer"
          style={{ fontSize: 'var(--text-xl)', marginBottom: '4px', lineHeight: 1.3 }}
        >
          Our Memory Timeline 📖
        </h3>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
          A golden walk through our favorite friendship milestones
        </p>
      </div>

      <div
        style={{
          maxHeight: 'min(52vh, 420px)',
          overflowY: 'auto',
          paddingRight: '4px',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(12px, 2.5vw, 20px)',
        }}
      >
        {timeline.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -15 : 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.12 }}
            className="glass-card"
            style={{
              padding: 'clamp(12px, 2.5vw, 20px)',
              display: 'flex',
              flexDirection: 'row',
              gap: 'clamp(10px, 2.5vw, 18px)',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Memory Image */}
            <div
              style={{
                width: 'clamp(80px, 22vw, 120px)',
                height: 'clamp(70px, 18vw, 100px)',
                borderRadius: 'clamp(10px, 2vw, 16px)',
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
                border: '1px solid rgba(255,255,255,0.8)',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Content */}
            <div style={{ flex: 1, textAlign: 'left', minWidth: '140px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: 'clamp(0.65rem, 0.6rem + 0.2vw, 0.78rem)',
                  fontWeight: 700,
                  color: 'var(--color-gold-dark)',
                  marginBottom: '3px',
                }}
              >
                <Calendar size={13} /> {item.year}
              </div>
              <h4
                className="font-display"
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-main)',
                  marginBottom: '4px',
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h4>
              <p style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--color-text-muted)',
                lineHeight: 1.5,
              }}>
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
