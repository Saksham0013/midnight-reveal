import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, CheckCircle2 } from 'lucide-react';
import GiftLetter from './gifts/GiftLetter';
// import GiftBirthdaySong from './gifts/GiftBirthdaySong';
import GiftInteractive from './gifts/GiftInteractive';
// import GiftVideo from './gifts/GiftVideo';
import PageContainer from './PageContainer';

/**
 * Interactive Animated Gift Boxes Component
 */
export default function GiftBoxes({ onProceed }) {
  const [openedGiftId, setOpenedGiftId] = useState(null);
  const [openedGiftsSet, setOpenedGiftsSet] = useState(new Set());

  const giftItems = [
    {
      id: 1,
      title: 'Heartfelt Letter',
      subtitle: 'SurpriseNote',
      icon: '💌',
      color: 'linear-gradient(135deg, #F5E3E7, #FAF8F5)',
    },
    // {
    //   id: 2,
    //   title: 'Birthday Song',
    //   subtitle: 'Upload Your Song',
    //   icon: '🎵',
    //   color: 'linear-gradient(135deg, #FFF4D2, #FCEABB)',
    // },
    {
      id: 4,
      title: 'Interactive Hub',
      subtitle: 'Certificate & Games',
      icon: '🎮',
      color: 'linear-gradient(135deg, #E8BFCA, #E6DCF5)',
    },
    // {
    //   id: 5,
    //   title: 'Video Message',
    //   subtitle: 'Play & Download',
    //   icon: '🎬',
    //   color: 'linear-gradient(135deg, #D4F0FB, #E8F7FF)',
    // },
  ];

  const handleOpenGift = (id) => {
    setOpenedGiftId(id);
    setOpenedGiftsSet((prev) => new Set(prev).add(id));
  };

  const activeGiftObj = giftItems.find((g) => g.id === openedGiftId);

  return (
    <PageContainer
      initial={{ opacity: 0, scale: 0.45, rotateY: -35, y: 70, filter: 'blur(14px)' }}
      animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.8, rotateY: 35, y: -60, filter: 'blur(10px)' }}
      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '780px',
          padding: 'clamp(20px, 4vh, 44px) clamp(16px, 4vw, 30px)',
          position: 'relative',
        }}
      >
        {/* Header */}
        <h2 className="font-display gold-shimmer" style={{ fontSize: 'clamp(1.5rem, 4.5vh, 2.4rem)', marginBottom: 'clamp(4px, 1vh, 6px)' }}>
          Your Secret Gift Boxes 🎁
        </h2>
        <p style={{ fontSize: 'clamp(0.8rem, 2vh, 0.95rem)', color: 'var(--color-text-muted)', marginBottom: 'clamp(16px, 3.5vh, 32px)' }}>
          Tap on each box to unwrap a unique surprise prepared just for you!
        </p>

        {/* 4 Animated Gift Boxes Grid */}
        <div
          className="gift-boxes-grid"
          style={{
            display: 'grid',
            gap: 'clamp(10px, 2vw, 20px)',
            marginBottom: 'clamp(16px, 3.5vh, 36px)',
          }}
        >
          {giftItems.map((gift) => {
            const isOpened = openedGiftsSet.has(gift.id);
            return (
              <motion.div
                key={gift.id}
                whileHover={{ scale: 1.05, y: -6 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOpenGift(gift.id)}
                className="glass-card"
                style={{
                  padding: 'clamp(12px, 2.5vh, 24px) clamp(8px, 1.5vw, 16px)',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  background: gift.color,
                  border: isOpened
                    ? '2px solid var(--color-gold)'
                    : '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: isOpened
                    ? '0 0 25px rgba(212, 175, 55, 0.3)'
                    : '0 8px 20px rgba(0,0,0,0.06)',
                }}
              >
                {/* Ribbon overlay */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    width: 'clamp(8px, 1.5vw, 12px)',
                    height: '100%',
                    background: 'linear-gradient(to bottom, #D4AF37, #FFF4D2, #D4AF37)',
                    opacity: 0.8,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '40%',
                    width: '100%',
                    height: 'clamp(8px, 1.5vh, 12px)',
                    background: 'linear-gradient(to right, #D4AF37, #FFF4D2, #D4AF37)',
                    opacity: 0.8,
                  }}
                />

                {/* Gift Icon Box */}
                <div
                  style={{
                    width: 'clamp(44px, 8vh, 64px)',
                    height: 'clamp(44px, 8vh, 64px)',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '1px solid var(--color-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'clamp(1.4rem, 3.5vh, 2rem)',
                    marginBottom: 'clamp(8px, 1.5vh, 14px)',
                    zIndex: 2,
                    boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
                  }}
                >
                  {gift.icon}
                </div>

                <h4
                  className="font-display"
                  style={{
                    fontSize: 'clamp(0.85rem, 2vh, 1rem)',
                    color: 'var(--color-text-main)',
                    zIndex: 2,
                    marginBottom: '2px',
                  }}
                >
                  {gift.title}
                </h4>
                <p
                  style={{
                    fontSize: 'clamp(0.7rem, 1.6vh, 0.78rem)',
                    color: 'var(--color-text-muted)',
                    zIndex: 2,
                  }}
                >
                  {gift.subtitle}
                </p>

                {/* Checkmark if opened */}
                {isOpened && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      zIndex: 3,
                    }}
                  >
                    <CheckCircle2 style={{ width: 'clamp(14px, 2vh, 18px)', height: 'clamp(14px, 2vh, 18px)' }} color="var(--color-gold-dark)" fill="#FFF" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress & CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(10px, 2vh, 16px)' }}>
          <p style={{ fontSize: 'clamp(0.8rem, 1.8vh, 0.9rem)', color: 'var(--color-text-muted)', fontWeight: 600 }}>
            Unwrapped: {openedGiftsSet.size} / {giftItems.length} Gifts ✨
          </p>

          <button className="btn-luxe pulse-glow" onClick={onProceed} style={{ padding: 'clamp(10px, 1.8vh, 14px) clamp(24px, 4vw, 32px)', fontSize: 'clamp(0.8rem, 2vh, 0.88rem)' }}>
            Enter Magical Finale <Gift style={{ width: 'clamp(16px, 1.8vh, 18px)', height: 'clamp(16px, 1.8vh, 18px)', marginLeft: '4px' }} />
          </button>
        </div>
      </div>

      {/* Gift Modal Popup */}
      <AnimatePresence>
        {openedGiftId !== null && activeGiftObj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 100,
              background: 'rgba(20, 15, 25, 0.65)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: 'clamp(12px, 4vw, 24px)',
              paddingTop: 'clamp(16px, 5vh, 40px)',
              overflowY: 'auto',
            }}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '600px',
                padding: 'clamp(48px, 6vh, 56px) clamp(14px, 3vw, 26px) clamp(20px, 4vh, 32px)',
                position: 'relative',
                overflow: 'visible',
                background: '#FAF8F5',
                marginBottom: 'clamp(12px, 3vh, 24px)',
              }}
            >
              {/* Close Modal Button */}
              <button
                onClick={() => setOpenedGiftId(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(0,0,0,0.06)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-main)',
                  zIndex: 10,
                }}
              >
                <X size={20} />
              </button>

              {/* Render Selected Gift Component */}
              {openedGiftId === 1 && <GiftLetter />}
              {/* {openedGiftId === 2 && <GiftBirthdaySong />} */}
              {openedGiftId === 4 && <GiftInteractive />}
              {/* {openedGiftId === 5 && <GiftVideo />} */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}
