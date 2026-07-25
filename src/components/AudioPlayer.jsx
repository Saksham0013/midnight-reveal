import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Music, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { SURPRISE_CONFIG } from '../data/surpriseData';
import './media.css';

/**
 * Persistent, compact background-music controls.
 */
export default function AudioPlayer({ isAudioStarted, setIsAudioStarted }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const audioRef = useRef(null);
  const playerRef = useRef(null);
  const playbackIntentRef = useRef(isAudioStarted);
  const mutedRef = useRef(isMuted);
  const shouldReduceMotion = useReducedMotion();

  const tracks = SURPRISE_CONFIG.bgMusicTracks;
  const currentTrack = tracks[trackIndex];

  useEffect(() => {
    if (!currentTrack) return undefined;

    const audio = new Audio(currentTrack.url);
    audio.loop = true;
    audio.volume = 0.5;
    audio.muted = mutedRef.current;
    audioRef.current = audio;

    const syncPlaying = () => setIsPlaying(true);
    const syncPaused = () => setIsPlaying(false);
    audio.addEventListener('play', syncPlaying);
    audio.addEventListener('pause', syncPaused);
    audio.addEventListener('ended', syncPaused);

    if (playbackIntentRef.current) {
      audio.play().catch(() => setIsPlaying(false));
    }

    return () => {
      audio.pause();
      audio.removeEventListener('play', syncPlaying);
      audio.removeEventListener('pause', syncPaused);
      audio.removeEventListener('ended', syncPaused);
      audio.src = '';

      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [currentTrack]);

  useEffect(() => {
    playbackIntentRef.current = isAudioStarted;

    const audio = audioRef.current;
    if (!audio || !isAudioStarted || !audio.paused) return;

    audio.play().catch(() => setIsPlaying(false));
  }, [isAudioStarted]);

  useEffect(() => {
    mutedRef.current = isMuted;

    const audio = audioRef.current;
    if (audio) audio.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const handleClickAway = (event) => {
      if (playerRef.current && !playerRef.current.contains(event.target)) {
        setShowControls(false);
      }
    };

    document.addEventListener('pointerdown', handleClickAway);
    return () => document.removeEventListener('pointerdown', handleClickAway);
  }, []);

  // Duck / restore BG music when birthday song plays
  useEffect(() => {
    const handlePause = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
      }
    };
    const handleResume = () => {
      const audio = audioRef.current;
      if (audio && playbackIntentRef.current) {
        audio.play().catch(() => {});
      }
    };

    document.addEventListener('bgmusic:pause', handlePause);
    document.addEventListener('bgmusic:resume', handleResume);
    return () => {
      document.removeEventListener('bgmusic:pause', handlePause);
      document.removeEventListener('bgmusic:resume', handleResume);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      return;
    }

    setIsAudioStarted(true);
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMutedState = !isMuted;
    audio.muted = nextMutedState;
    setIsMuted(nextMutedState);
  };

  const nextTrack = () => {
    if (tracks.length < 2) return;
    setTrackIndex((previous) => (previous + 1) % tracks.length);
  };

  return null;
}
