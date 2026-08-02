import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MUSIC_URL = "/background-music.MP3";

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    const startAudio = () => {
      if (startedRef.current) return;
      audio.play().then(() => {
        startedRef.current = true;
        setIsPlaying(true);
        document.removeEventListener("click", startAudio);
        document.removeEventListener("keydown", startAudio);
      }).catch(() => {});
    };

    // Try immediate autoplay first
    audio.play().then(() => {
      startedRef.current = true;
      setIsPlaying(true);
    }).catch(() => {
      // Autoplay blocked — start on first user interaction
      document.addEventListener("click", startAudio);
      document.addEventListener("keydown", startAudio);
    });

    return () => {
      audio.pause();
      audio.src = "";
      document.removeEventListener("click", startAudio);
      document.removeEventListener("keydown", startAudio);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <motion.button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full border border-accent/40 bg-background/80 backdrop-blur-sm text-accent flex items-center justify-center hover:border-accent hover:scale-110 transition-all duration-500"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      aria-label={isPlaying ? "Mute music" : "Play music"}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.span key="on" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <Volume2 className="w-4 h-4" />
          </motion.span>
        ) : (
          <motion.span key="off" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <VolumeX className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default MusicToggle;
