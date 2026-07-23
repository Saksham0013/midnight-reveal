import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Web Audio API Hook for Microphone Blow Detection
 * Detects high-frequency noise & volume spikes characteristic of blowing into a microphone.
 */
export function useMicBlowDetector({ onBlowExtinguish, threshold = 45, isEnabled = true }) {
  const [isListening, setIsListening] = useState(false);
  const [micPermissionDenied, setMicPermissionDenied] = useState(false);
  const [blowIntensity, setBlowIntensity] = useState(0);
  
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const streamRef = useRef(null);
  const animFrameRef = useRef(null);
  const consecutiveBlowCountRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  const stopListening = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsListening(false);
    setBlowIntensity(0);
  }, []);

  const startListening = useCallback(async () => {
    if (!isEnabled || hasTriggeredRef.current) return;

    try {
      setMicPermissionDenied(false);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: false,
          autoGainControl: false
        }
      });
      streamRef.current = stream;

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.3;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsListening(true);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const analyzeAudio = () => {
        if (!analyserRef.current || hasTriggeredRef.current) return;

        analyserRef.current.getByteFrequencyData(dataArray);

        // Blow sounds have heavy low and mid-high frequency energy
        // Calculate average volume across middle/high bins (bins 10 to 120)
        let sum = 0;
        const startBin = 10;
        const endBin = Math.min(120, bufferLength);
        
        for (let i = startBin; i < endBin; i++) {
          sum += dataArray[i];
        }

        const averageVolume = sum / (endBin - startBin);
        const intensity = Math.min(100, Math.round((averageVolume / 180) * 100));
        setBlowIntensity(intensity);

        if (averageVolume > threshold) {
          consecutiveBlowCountRef.current += 1;
          // Require roughly 5 consecutive frames (~100ms) of blowing noise
          if (consecutiveBlowCountRef.current >= 5 && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            if (onBlowExtinguish) {
              onBlowExtinguish();
            }
            stopListening();
            return;
          }
        } else {
          consecutiveBlowCountRef.current = Math.max(0, consecutiveBlowCountRef.current - 1);
        }

        animFrameRef.current = requestAnimationFrame(analyzeAudio);
      };

      analyzeAudio();
    } catch (err) {
      console.warn("Microphone access denied or unavailable:", err);
      setMicPermissionDenied(true);
      setIsListening(false);
    }
  }, [isEnabled, threshold, onBlowExtinguish, stopListening]);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, [stopListening]);

  return {
    isListening,
    micPermissionDenied,
    blowIntensity,
    startListening,
    stopListening
  };
}
