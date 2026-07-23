import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import ParticlesBackground from './components/ParticlesBackground';
import AudioPlayer from './components/AudioPlayer';
import CountdownLockScreen from './components/CountdownLockScreen';
import PasscodeScreen from './components/PasscodeScreen';
import CinematicIntro from './components/CinematicIntro';
import BirthdayCake from './components/BirthdayCake';
import PhotoGallery from './components/PhotoGallery';
import GiftBoxes from './components/GiftBoxes';
import MagicalFinale from './components/MagicalFinale';

import './styles/index.css';

/**
 * Main Application Component & Stage Machine
 * Stages: COUNTDOWN -> PASSCODE -> INTRO -> CAKE -> GALLERY -> GIFTS -> FINALE
 */
export default function App() {
  const [stage, setStage] = useState('COUNTDOWN');
  const [isAudioStarted, setIsAudioStarted] = useState(false);

  const handlePasscodeUnlock = () => {
    setIsAudioStarted(true);
    setStage('INTRO');
  };

  return (
    <div className="app-container">
      {/* Dynamic Animated Canvas Background */}
      <ParticlesBackground mode={stage === 'FINALE' ? 'magical' : 'subtle'} />

      {/* Persistent Audio Player */}
      <AudioPlayer
        isAudioStarted={isAudioStarted}
        setIsAudioStarted={setIsAudioStarted}
      />

      {/* Main Screen Stage Transitions */}
      <main className="stage-shell" aria-live="polite">
      <AnimatePresence mode="wait">
        {stage === 'COUNTDOWN' && (
          <CountdownLockScreen key="countdown" onUnlock={() => setStage('PASSCODE')} />
        )}

        {stage === 'PASSCODE' && (
          <PasscodeScreen key="passcode" onUnlock={handlePasscodeUnlock} />
        )}

        {stage === 'INTRO' && (
          <CinematicIntro key="intro" onProceed={() => setStage('CAKE')} />
        )}

        {stage === 'CAKE' && (
          <BirthdayCake key="cake" onProceed={() => setStage('GALLERY')} />
        )}

        {stage === 'GALLERY' && (
          <PhotoGallery key="gallery" onProceed={() => setStage('GIFTS')} />
        )}

        {stage === 'GIFTS' && (
          <GiftBoxes key="gifts" onProceed={() => setStage('FINALE')} />
        )}

        {stage === 'FINALE' && (
          <MagicalFinale key="finale" onReplay={() => setStage('INTRO')} />
        )}
      </AnimatePresence>
      </main>
    </div>
  );
}
