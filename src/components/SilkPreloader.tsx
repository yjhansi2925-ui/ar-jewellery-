import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARHeroSculpture } from './ARMonogram';

interface SilkPreloaderProps {
  onComplete: () => void;
}

export const SilkPreloader: React.FC<SilkPreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 650);
    }, 1550);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="silk-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-6%',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => {
            setVisible(false);
            window.setTimeout(onComplete, 300);
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-midnight text-pearl"
        >
          {/* Ambient champagne & violet opening glow */}
          <div className="animate-hero-aurora pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/45 blur-[110px]" />
          <div className="animate-ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] rounded-full border border-champagne/35" />
          <div
            className="animate-ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] rounded-full border border-lavender/25"
            style={{ animationDelay: '0.8s' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <div className="relative flex h-32 w-64 items-center justify-center">
              <div className="brightness-0 invert opacity-95 drop-shadow-[0_0_24px_rgba(237,215,178,0.45)]">
                <ARHeroSculpture className="h-auto w-60" />
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.28em' }}
              animate={{ opacity: 0.86, letterSpacing: '0.42em' }}
              transition={{ delay: 0.2, duration: 0.85 }}
              className="mt-2 text-center text-[10px] font-medium uppercase text-goldlight"
            >
              Maison de Haute Joaillerie
            </motion.p>

            {/* Hairline loading progress */}
            <div className="mt-7 h-px w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-lavender via-champagne to-goldlight"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.6 }}
              className="mt-4 text-[9px] uppercase tracking-[0.26em] text-mist"
            >
              Tap anywhere to enter
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
