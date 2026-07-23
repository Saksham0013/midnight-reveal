import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Dices, Brain, Heart, Printer, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SURPRISE_CONFIG } from '../../data/surpriseData';

/**
 * Gift 4: Fun Interactive Gift Hub
 */
export default function GiftInteractive() {
  const [activeTab, setActiveTab] = useState('certificate');

  return (
    <div style={{ width: '100%' }}>
      {/* Navigation Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(4px, 1vw, 8px)',
          flexWrap: 'wrap',
          marginBottom: 'clamp(12px, 2.5vh, 24px)',
        }}
      >
        {[
          { id: 'certificate', label: 'Certificate 📜', icon: Award },
          { id: 'wheel', label: 'Lucky Wheel 🎡', icon: Dices },
          { id: 'game', label: 'Memory Game 🎮', icon: Brain },
          { id: 'reasons', label: '10 Reasons 💖', icon: Heart },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: 'clamp(6px, 1.2vh, 8px) clamp(10px, 2vw, 16px)',
                borderRadius: '50px',
                border: '1px solid var(--color-gold)',
                background: isActive ? 'linear-gradient(135deg, #D4AF37, #E6C687)' : 'rgba(255, 255, 255, 0.6)',
                color: isActive ? '#FFF' : 'var(--color-text-main)',
                fontWeight: 600,
                fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.25s ease',
              }}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Container */}
      <div style={{ maxHeight: 'clamp(240px, 55vh, 450px)', overflowY: 'auto', padding: '4px' }}>
        <AnimatePresence mode="wait">
          {activeTab === 'certificate' && <CertificateTab key="certificate" />}
          {activeTab === 'wheel' && <LuckyWheelTab key="wheel" />}
          {activeTab === 'game' && <MemoryGameTab key="game" />}
          {activeTab === 'reasons' && <ReasonsTab key="reasons" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* Tab 1: Friendship Certificate */
function CertificateTab() {
  const { certificate } = SURPRISE_CONFIG;

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    // 1. Draw Background Gradient
    const grad = ctx.createLinearGradient(0, 0, 800, 600);
    grad.addColorStop(0, '#FFFDF9');
    grad.addColorStop(1, '#FAF4F6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 600);

    // 2. Draw Double Border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 760, 560);
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 740, 540);

    // 3. Draw Gold Trophy / Emblem at Top
    ctx.fillStyle = '#B58F24';
    ctx.font = '36px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏆', 400, 95);

    // 4. Title
    ctx.fillStyle = '#332735';
    ctx.font = 'bold 26px Georgia, serif';
    // Remove formatting/emojis for standard output title
    const cleanTitle = certificate.title.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "").trim();
    ctx.fillText(cleanTitle.toUpperCase(), 400, 155);

    // 5. Subtitle
    ctx.fillStyle = '#6C5B72';
    ctx.font = 'italic 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(certificate.subtitle, 400, 195);

    // 6. Awardee Name
    ctx.fillStyle = '#B58F24';
    ctx.font = 'italic bold 44px Georgia, serif';
    // Remove crown emoji for elegant text render if present
    const cleanAwardee = certificate.awardee.replace(/👑/g, "").trim();
    ctx.fillText(cleanAwardee, 400, 270);

    // 7. Reason text
    ctx.fillStyle = '#332735';
    ctx.font = '18px Georgia, serif';
    
    // Wrap reason text
    const words = certificate.reason.split(' ');
    let line = '';
    let currentY = 335;
    const maxWidth = 600;
    const lineHeight = 28;
    
    for (let n = 0; n < words.length; n++) {
      let testLine = line + words[n] + ' ';
      let testWidth = ctx.measureText(testLine).width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, 400, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 400, currentY);

    // 8. Issued By details
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6C5B72';
    ctx.font = '14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Issued By:', 80, 500);
    ctx.fillStyle = '#B58F24';
    ctx.font = 'italic 24px Georgia, serif';
    const cleanIssuedBy = certificate.issuedBy.replace(/✍️/g, "").trim();
    ctx.fillText(cleanIssuedBy, 80, 535);

    // 9. Seal Emblem
    ctx.beginPath();
    ctx.arc(680, 500, 35, 0, 2 * Math.PI);
    ctx.fillStyle = '#D4AF37';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#B58F24';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SEAL', 680, 498);
    ctx.font = '12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('★', 680, 515);

    // 10. Trigger Download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'Certificate_of_Friendship.png';
    link.href = dataUrl;
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ textAlign: 'center', width: '100%' }}
    >
      <div
        className="glass-card"
        style={{
          padding: 'clamp(16px, 3.5vh, 36px) clamp(12px, 3vw, 28px)',
          border: '3px double var(--color-gold)',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #FFFDF9 0%, #FAF4F6 100%)',
          position: 'relative',
          maxWidth: '520px',
          margin: '0 auto',
        }}
      >
        <Award style={{ width: 'clamp(32px, 6vh, 44px)', height: 'clamp(32px, 6vh, 44px)', marginBottom: '8px' }} color="var(--color-gold-dark)" />
        <h3 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.3rem, 3vh, 1.8rem)', letterSpacing: '1px' }}>
          {certificate.title}
        </h3>
        <p style={{ fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)', color: 'var(--color-text-muted)', marginBottom: 'clamp(8px, 2vh, 16px)' }}>
          {certificate.subtitle}
        </p>

        <h2 className="font-script" style={{ fontSize: 'clamp(2rem, 6vh, 3.2rem)', color: 'var(--color-text-main)', marginBottom: 'clamp(8px, 2vh, 16px)' }}>
          {certificate.awardee}
        </h2>

        <p style={{ fontSize: 'clamp(0.8rem, 2vh, 0.95rem)', color: 'var(--color-text-main)', lineHeight: 1.6, marginBottom: 'clamp(16px, 3.5vh, 24px)' }}>
          {certificate.reason}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '20px' }}>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Issued By:</p>
            <p className="font-script" style={{ fontSize: 'clamp(1.2rem, 3.5vh, 1.5rem)', color: 'var(--color-gold-dark)' }}>
              {certificate.issuedBy}
            </p>
          </div>

          <div
            style={{
              width: 'clamp(48px, 9vh, 64px)',
              height: 'clamp(48px, 9vh, 64px)',
              borderRadius: '50%',
              border: '2px dashed var(--color-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(0.55rem, 1.2vh, 0.65rem)',
              fontWeight: 700,
              color: 'var(--color-gold-dark)',
              textAlign: 'center',
            }}
          >
            ⭐ SEAL ⭐
          </div>
        </div>
      </div>

      <button className="btn-secondary" onClick={handleDownload} style={{ marginTop: 'clamp(12px, 2.5vh, 20px)', padding: 'clamp(8px, 1.8vh, 12px) clamp(16px, 3vw, 24px)', fontSize: 'clamp(0.8rem, 2vh, 0.9rem)' }}>
        <Printer size={16} /> Download Certificate
      </button>
    </motion.div>
  );
}

/* Tab 2: Lucky Wheel of Messages */
function LuckyWheelTab() {
  const { luckyWheelOptions } = SURPRISE_CONFIG;
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelectedResult(null);

    const randomRot = Math.floor(1800 + Math.random() * 1800); // 5-10 full rotations
    const finalRot = rotation + randomRot;
    setRotation(finalRot);

    setTimeout(() => {
      setIsSpinning(false);
      const sliceAngle = 360 / luckyWheelOptions.length;
      const normalizedAngle = (360 - (finalRot % 360)) % 360;
      const winningIndex = Math.floor(normalizedAngle / sliceAngle);
      setSelectedResult(luckyWheelOptions[winningIndex]);

      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ textAlign: 'center', width: '100%' }}
    >
      <h3 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.2rem, 3vh, 1.6rem)', marginBottom: '4px' }}>
        Spin The Lucky Wheel! 🎡
      </h3>
      <p style={{ fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)', color: 'var(--color-text-muted)', marginBottom: 'clamp(12px, 2.5vh, 20px)' }}>
        Spin to reveal your special friendship coupon or surprise note
      </p>

      {/* Wheel Visual */}
      <div style={{ position: 'relative', width: 'clamp(160px, 30vh, 220px)', height: 'clamp(160px, 30vh, 220px)', margin: '0 auto clamp(12px, 2.5vh, 20px)' }}>
        {/* Pointer */}
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            width: 0,
            height: 0,
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderTop: '18px solid var(--color-gold)',
          }}
        />

        {/* Wheel Disc */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '4px solid var(--color-gold)',
            background: 'conic-gradient(#F5E3E7 0deg 45deg, #E6DCF5 45deg 90deg, #FFF4D2 90deg 135deg, #FAF8F5 135deg 180deg, #F5E3E7 180deg 225deg, #E6DCF5 225deg 270deg, #FFF4D2 270deg 315deg, #FAF8F5 315deg 360deg)',
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? 'transform 4s cubic-bezier(0.15, 0.9, 0.2, 1)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          }}
        >
          <div
            style={{
              width: 'clamp(38px, 7vh, 50px)',
              height: 'clamp(38px, 7vh, 50px)',
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '2px solid var(--color-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 'clamp(0.7rem, 1.5vh, 0.8rem)',
              color: 'var(--color-gold-dark)',
            }}
          >
            SPIN
          </div>
        </div>
      </div>

      <button className="btn-luxe" onClick={spinWheel} disabled={isSpinning} style={{ padding: 'clamp(8px, 1.8vh, 12px) clamp(20px, 4vw, 28px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
        <Dices size={18} /> {isSpinning ? 'Spinning...' : 'Spin Wheel!'}
      </button>

      {selectedResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            marginTop: 'clamp(12px, 2.5vh, 20px)',
            padding: 'clamp(10px, 1.8vh, 16px) clamp(16px, 4vw, 24px)',
            borderRadius: '50px',
            border: '2px solid var(--color-gold)',
            background: 'rgba(255, 255, 255, 0.9)',
            display: 'inline-block',
            maxWidth: '90%',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>You Won:</p>
          <h4 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1rem, 2.2vh, 1.2rem)', marginTop: '2px' }}>
            {selectedResult}
          </h4>
        </motion.div>
      )}
    </motion.div>
  );
}

/* Tab 3: Mini Memory Game */
function MemoryGameTab() {
  const initialCards = [
    { id: 1, icon: '👑', matchId: 1, flipped: false, matched: false },
    { id: 2, icon: '👑', matchId: 1, flipped: false, matched: false },
    { id: 3, icon: '💎', matchId: 2, flipped: false, matched: false },
    { id: 4, icon: '💎', matchId: 2, flipped: false, matched: false },
    { id: 5, icon: '🌸', matchId: 3, flipped: false, matched: false },
    { id: 6, icon: '🌸', matchId: 3, flipped: false, matched: false },
    { id: 7, icon: '🎁', matchId: 4, flipped: false, matched: false },
    { id: 8, icon: '🎁', matchId: 4, flipped: false, matched: false },
  ];

  const [cards, setCards] = useState(() => shuffleArray(initialCards));
  const [selectedCards, setSelectedCards] = useState([]);
  const [matches, setMatches] = useState(0);

  function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  const handleCardClick = (index) => {
    if (selectedCards.length === 2 || cards[index].flipped || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newSelected = [...selectedCards, { ...newCards[index], index }];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      if (newSelected[0].matchId === newSelected[1].matchId) {
        // Match found!
        setTimeout(() => {
          newCards[newSelected[0].index].matched = true;
          newCards[newSelected[1].index].matched = true;
          setCards(newCards);
          setSelectedCards([]);
          setMatches((prev) => prev + 1);

          if (matches + 1 === 4) {
            confetti({ particleCount: 80, spread: 70 });
          }
        }, 500);
      } else {
        // Not a match
        setTimeout(() => {
          newCards[newSelected[0].index].flipped = false;
          newCards[newSelected[1].index].flipped = false;
          setCards(newCards);
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  const restartGame = () => {
    setCards(shuffleArray(initialCards.map((c) => ({ ...c, flipped: false, matched: false }))));
    setSelectedCards([]);
    setMatches(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ textAlign: 'center', width: '100%' }}
    >
      <h3 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.2rem, 3vh, 1.6rem)', marginBottom: '4px' }}>
        Memory Match Game 🎮
      </h3>
      <p style={{ fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)', color: 'var(--color-text-muted)', marginBottom: 'clamp(12px, 2.5vh, 16px)' }}>
        Find all 4 matching pairs of icons! Matches: {matches} / 4
      </p>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 'clamp(8px, 1.5vw, 12px)',
          maxWidth: '320px',
          margin: '0 auto clamp(12px, 2.5vh, 20px)',
          width: '100%',
        }}
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(idx)}
            style={{
              height: 'clamp(50px, 9vh, 70px)',
              borderRadius: '16px',
              background: card.flipped || card.matched ? '#FFFFFF' : 'linear-gradient(135deg, #F5E3E7, #E6DCF5)',
              border: '1.5px solid var(--color-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(1.3rem, 3vh, 1.8rem)',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            {card.flipped || card.matched ? card.icon : '✨'}
          </motion.div>
        ))}
      </div>

      <button className="btn-secondary" onClick={restartGame} style={{ padding: 'clamp(6px, 1.5vh, 10px) clamp(16px, 3vw, 20px)', fontSize: 'clamp(0.75rem, 1.8vh, 0.85rem)' }}>
        <RotateCcw size={16} /> Reset Game
      </button>
    </motion.div>
  );
}

/* Tab 4: 10 Reasons Why You're Amazing */
function ReasonsTab() {
  const { reasons } = SURPRISE_CONFIG;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ textAlign: 'center', width: '100%' }}
    >
      <h3 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.2rem, 3vh, 1.6rem)', marginBottom: 'clamp(12px, 2.5vh, 16px)' }}>
        10 Reasons Why You're Amazing 💖
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(6px, 1.2vh, 10px)' }}>
        {reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass-card"
            style={{
              padding: 'clamp(8px, 1.5vh, 12px) clamp(12px, 2.5vw, 20px)',
              borderRadius: '16px',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span
              style={{
                width: 'clamp(24px, 4vh, 28px)',
                height: 'clamp(24px, 4vh, 28px)',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37, #E6C687)',
                color: '#FFF',
                fontWeight: 700,
                fontSize: 'clamp(0.7rem, 1.5vh, 0.8rem)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {idx + 1}
            </span>
            <p style={{ fontSize: 'clamp(0.8rem, 1.8vh, 0.92rem)', color: 'var(--color-text-main)', fontWeight: 500 }}>
              {reason}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
