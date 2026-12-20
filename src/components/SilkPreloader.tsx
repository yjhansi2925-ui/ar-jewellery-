import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StarGlyph } from './StarGlyph';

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
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => {
            setVisible(false);
            window.setTimeout(onComplete, 350);
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-midnight text-pearl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Delicate orbital ring */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
              <motion.svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              >
                <ellipse
                  cx="60"
                  cy="60"
                  rx="50"
                  ry="24"
                  fill="none"
                  stroke="rgba(201, 164, 108, 0.6)"
                  strokeWidth="1"
                  transform="rotate(-22 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="60"
                  rx="48"
                  ry="20"
                  fill="none"
                  stroke="rgba(205, 184, 238, 0.35)"
                  strokeWidth="0.75"
                  transform="rotate(24 60 60)"
                />
              </motion.svg>
              <motion.div
                animate={{ scale: [0.85, 1.15, 0.95, 1], rotate: [0, 90, 90] }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-goldlight"
              >
                <StarGlyph size={28} />
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl font-light italic tracking-[0.12em] text-champagne-gradient"
            >
              Calysse
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-2 text-[10px] font-medium uppercase tracking-[0.38em] text-mist"
            >
              Maison de Haute Joaillerie
            </motion.p>

            {/* Hairline loading progress */}
            <div className="mt-8 h-px w-40 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-lavender via-champagne to-goldlight"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
