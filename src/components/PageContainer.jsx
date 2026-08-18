import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable PageContainer component.
 * Wraps every page to ensure content is perfectly centered
 * both vertically and horizontally within the viewport (100vw x 100vh).
 * Prevents vertical/horizontal scrolling on all screen heights and widths.
 */
export default function PageContainer({ children, className = '', style = {}, ...motionProps }) {
  return (
    <motion.div 
      className={`page-container ${className}`}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100dvh',
        height: '100dvh',
        width: '100%',
        padding: 'clamp(12px, 3vh, 40px) clamp(12px, 3vw, 40px)',
        boxSizing: 'border-box',
        position: 'relative',
        zIndex: 10,
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
        ...style
      }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
