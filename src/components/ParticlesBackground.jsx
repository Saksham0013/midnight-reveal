import React, { useEffect, useRef } from 'react';

const SYMBOLS = ['✨', '💖', '🌸', '💫', '🦋'];

export default function ParticlesBackground({ mode = 'subtle' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrame;
    let paused = document.hidden || reduceMotion.matches;
    let width = 0;
    let height = 0;
    let particles = [];

    const getParticleCount = () => {
      const area = window.innerWidth * window.innerHeight;
      const density = mode === 'magical' ? 1 / 22000 : 1 / 38000;
      return Math.min(mode === 'magical' ? 68 : 42, Math.max(16, Math.round(area * density)));
    };

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + .7,
      tint: Math.random() > .5 ? '212, 175, 55' : '232, 191, 202',
      opacity: Math.random() * .42 + .16,
      speedX: (Math.random() - .5) * .22,
      speedY: -(Math.random() * .34 + .1),
      pulse: Math.random() * Math.PI * 2,
      symbol: mode === 'magical' && Math.random() > .75 ? SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)] : null,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: getParticleCount() }, createParticle);
    };

    const resetParticle = (particle) => {
      particle.x = Math.random() * width;
      particle.y = height + 14;
      particle.pulse = Math.random() * Math.PI * 2;
    };

    const draw = () => {
      if (paused) return;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.pulse += .018;
        if (particle.y < -20 || particle.x < -20 || particle.x > width + 20) resetParticle(particle);
        const opacity = Math.max(.08, Math.min(.72, particle.opacity + Math.sin(particle.pulse) * .14));
        context.globalAlpha = opacity;
        if (particle.symbol) {
          context.font = `${12 + Math.sin(particle.pulse) * 2}px system-ui`;
          context.fillText(particle.symbol, particle.x, particle.y);
        } else {
          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fillStyle = `rgb(${particle.tint})`;
          context.shadowBlur = 8;
          context.shadowColor = 'rgba(198, 157, 55, .34)';
          context.fill();
        }
      });
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      animationFrame = requestAnimationFrame(draw);
    };

    const updatePausedState = () => {
      paused = document.hidden || reduceMotion.matches;
      if (!paused) {
        cancelAnimationFrame(animationFrame);
        draw();
      }
    };

    resize();
    updatePausedState();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', updatePausedState);
    reduceMotion.addEventListener('change', updatePausedState);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', updatePausedState);
      reduceMotion.removeEventListener('change', updatePausedState);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="particles-background" aria-hidden="true" />;
}
