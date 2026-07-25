import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Download } from "lucide-react";

// Background-music helpers
const bgPause = () => document.dispatchEvent(new Event("bgmusic:pause"));
const bgResume = () => document.dispatchEvent(new Event("bgmusic:resume"));

// Default public song
const DEFAULT_SONG_URL = "/Birthday song.mp3";
const DEFAULT_SONG_NAME = "Birthday Song";

/**
 * Gift 2: Personalized Happy Birthday Song - Player
 */
export default function GiftBirthdaySong() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isCustom, setIsCustom] = useState(false);
  const [audioURL, setAudioURL] = useState(DEFAULT_SONG_URL);
  const [trackName, setTrackName] = useState(DEFAULT_SONG_NAME);

  const audioRef = useRef(null);
  const rafRef = useRef(null);

  // RAF-based progress tick - smooth and reliable
  const tick = useCallback(() => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startTick = useCallback(() => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const stopTick = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
  }, []);

  // Sync audio src whenever URL changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    stopTick();
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    audio.src = audioURL;
    audio.load();
  }, [audioURL, stopTick]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTick();
      if (audioRef.current) audioRef.current.pause();
      bgResume();
    };
  }, []); // eslint-disable-line

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      stopTick();
      bgResume();
    } else {
      audio.play()
        .then(() => { setIsPlaying(true); startTick(); bgPause(); })
        .catch(() => { });
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(ratio * duration);
  };

  const resetSong = () => {
    const audio = audioRef.current;
    if (audio) { audio.pause(); audio.currentTime = 0; }
    stopTick();
    bgResume();
    if (isCustom) { URL.revokeObjectURL(audioURL); setIsCustom(false); }
    setAudioURL(DEFAULT_SONG_URL);
    setTrackName(DEFAULT_SONG_NAME);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  };

  const downloadSong = () => {
    const a = document.createElement("a");
    a.href = audioURL;
    a.download = trackName + (isCustom ? "" : ".mp3");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const fmt = (s) => {
    if (!isFinite(s) || isNaN(s) || s < 0) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div style={{ textAlign: "center", width: "100%", boxSizing: "border-box" }}>

      {/* Audio element - always mounted, never remounts */}
      <audio
        ref={audioRef}
        src={audioURL}
        onLoadedMetadata={() => { if (audioRef.current) setDuration(audioRef.current.duration); }}
        onEnded={() => { setIsPlaying(false); stopTick(); setCurrentTime(0); bgResume(); }}
      />

      {/* Header */}
      <h3
        className="font-display gold-shimmer"
        style={{ fontSize: "clamp(1rem, 3.5vw, 1.5rem)", marginBottom: "2px", lineHeight: 1.3 }}
      >
        Your Birthday Song 🎵
      </h3>
      <p style={{
        fontSize: "clamp(0.7rem, 2.5vw, 0.88rem)",
        color: "var(--color-text-muted)",
        marginBottom: "clamp(12px, 3vw, 22px)",
        padding: "0 8px",
      }}>
        {isCustom ? "Your personalized song is ready!" : "Playing your special birthday song"}
      </p>

      {/* Player card */}
  <div
    className="glass-card"
    style={{
      padding: "clamp(12px, 3vw, 22px) clamp(10px, 3.5vw, 20px)",
      borderRadius: "clamp(16px, 3.5vw, 24px)",
      background: "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(255,249,230,0.96) 100%)",
      border: "2px solid rgba(212,175,55,0.35)",
      maxWidth: "min(400px, 100%)",
      margin: "0 auto",
      boxShadow: "0 10px 36px rgba(212,175,55,0.14)",
      boxSizing: "border-box",
    }}
  >
    {/* Spinning disc */}
    <motion.div
      animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
      transition={isPlaying ? { duration: 6, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
      style={{
        width: "clamp(60px, 14vw, 88px)",
        height: "clamp(60px, 14vw, 88px)",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #FFF4D2 0%, #E6DCF5 50%, #F5E3E7 100%)",
        border: "3px solid var(--color-gold)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto clamp(8px, 2vw, 14px)",
        boxShadow: isPlaying
          ? "0 0 0 6px rgba(212,175,55,0.13), 0 0 0 14px rgba(212,175,55,0.06)"
          : "0 8px 24px rgba(0,0,0,0.09)",
        transition: "box-shadow 0.4s ease",
        fontSize: "clamp(1.4rem, 4.5vw, 2rem)",
      }}
    >
      🎂
    </motion.div>

    {/* Track name */}
    <p
      className="font-display"
      style={{
        fontSize: "clamp(0.78rem, 2.5vw, 0.96rem)",
        fontWeight: 700,
        color: "var(--color-text-main)",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        maxWidth: "100%",
        margin: "0 auto clamp(2px, 0.8vw, 4px)",
      }}
    >
      {trackName}
    </p>
    <p style={{
      fontSize: "clamp(0.6rem, 1.8vw, 0.72rem)",
      color: "var(--color-text-muted)",
      marginBottom: "clamp(8px, 2.5vw, 16px)",
    }}>
      {isCustom ? "Your Personalized Song" : "Happy Birthday Special"} 🎉
    </p>

    {/* Waveform bars */}
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "clamp(2px, 0.5vw, 3px)",
      height: "clamp(20px, 4vw, 30px)",
      marginBottom: "clamp(8px, 2vw, 14px)",
    }}>
      {[...Array(22)].map((_, i) => (
        <motion.div
          key={i}
          animate={isPlaying ? { height: [3, 3 + ((i * 7 + 13) % 22), 3] } : { height: 3 }}
          transition={{ duration: 0.5 + (i % 3) * 0.12, repeat: Infinity, delay: i * 0.045, ease: "easeInOut" }}
          style={{
            width: "clamp(2px, 0.5vw, 3px)",
            background: "linear-gradient(to top, #D4AF37, #E6C687)",
            borderRadius: "4px",
            minHeight: "3px",
          }}
        />
      ))}
    </div>

    {/* Seekable progress bar */}
    <div
      onClick={handleSeek}
      style={{
        width: "100%",
        height: "clamp(5px, 1vw, 6px)",
        background: "rgba(0,0,0,0.07)",
        borderRadius: "10px",
        cursor: "pointer",
        marginBottom: "clamp(3px, 0.8vw, 5px)",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background: "linear-gradient(90deg, #D4AF37, #E6C687)",
          borderRadius: "10px",
        }}
      />
    </div>

    {/* Timestamps */}
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      fontSize: "clamp(0.56rem, 1.6vw, 0.68rem)",
      color: "var(--color-text-muted)",
      marginBottom: "clamp(12px, 3vw, 20px)",
    }}>
      <span>{fmt(currentTime)}</span>
      <span>{fmt(duration)}</span>
    </div>

    {/* Controls */}
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "clamp(14px, 4.5vw, 24px)",
    }}>
      {/* Reset */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={resetSong}
        title="Restore default song"
        style={{
          width: "clamp(32px, 8vw, 40px)",
          height: "clamp(32px, 8vw, 40px)",
          borderRadius: "50%",
          border: "1.5px solid rgba(212,175,55,0.45)",
          background: "rgba(255,255,255,0.85)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text-muted)",
        }}
      >
        <RotateCcw size={14} />
      </motion.button>

      {/* Play / Pause */}
      <motion.button
        whileTap={{ scale: 0.91 }}
        whileHover={{ scale: 1.07 }}
        onClick={togglePlay}
        style={{
          width: "clamp(48px, 13vw, 62px)",
          height: "clamp(48px, 13vw, 62px)",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg, #D4AF37 0%, #E6C687 100%)",
          color: "#FFF",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 28px rgba(212,175,55,0.48)",
        }}
      >
        {isPlaying
          ? <Pause size={22} />
          : <Play size={22} style={{ marginLeft: "2px" }} />}
      </motion.button>

      {/* Download */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={downloadSong}
        title="Download song"
        style={{
          width: "clamp(32px, 8vw, 40px)",
          height: "clamp(32px, 8vw, 40px)",
          borderRadius: "50%",
          border: "1.5px solid rgba(212,175,55,0.45)",
          background: "rgba(255,255,255,0.85)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-gold-dark)",
        }}
      >
        <Download size={14} />
      </motion.button>
    </div>

    {/* Hint labels */}
    <p style={{
      fontSize: "clamp(0.56rem, 1.6vw, 0.66rem)",
      color: "var(--color-text-muted)",
      marginTop: "clamp(6px, 1.5vw, 10px)",
      opacity: 0.6,
      letterSpacing: "0.02em",
    }}>
      ↺ Restore &nbsp;&nbsp; ▶ Play / Pause &nbsp;&nbsp; ⬇ Download
    </p>
  </div>

  {/* Floating notes */ }
  <div style={{
    display: "flex",
    justifyContent: "center",
    gap: "clamp(5px, 2vw, 12px)",
    marginTop: "clamp(8px, 2.5vw, 14px)",
    fontSize: "clamp(0.75rem, 2.5vw, 1rem)",
    opacity: 0.45,
  }}>
    {["🎵", "🎶", "🎂", "🎶", "🎵"].map((n, i) => (
      <motion.span
        key={i}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
      >
        {n}
      </motion.span>
    ))}
  </div>
    </div >
  );
}