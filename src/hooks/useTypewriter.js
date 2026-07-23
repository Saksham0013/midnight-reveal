import { useState, useEffect, useRef } from 'react';

/**
 * Typewriter Hook for Letter Reading
 * Types text character by character with optional pause and cursor blinking
 */
export function useTypewriter(fullText = '', speed = 35, startTyping = true) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!startTyping || !fullText) return;

    indexRef.current = 0;
    setDisplayedText('');
    setIsComplete(false);

    const timer = setInterval(() => {
      if (indexRef.current < fullText.length) {
        setDisplayedText(prev => prev + fullText.charAt(indexRef.current));
        indexRef.current += 1;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [fullText, speed, startTyping]);

  const skipTyping = () => {
    setDisplayedText(fullText);
    setIsComplete(true);
  };

  return { displayedText, isComplete, skipTyping };
}
