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
      window.setTimeout(onComplete, 600);
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="silk-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => {
            setVisible(false);
            window.setTimeout(onComplete, 300);
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-midnight text-pearl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative flex h-32 w-64 items-center justify-center">
              <div className="brightness-0 invert opacity-95">
                <ARHeroSculpture className="h-auto w-60" />
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="mt-2 text-[10px] font-medium uppercase tracking-[0.42em] text-goldlight"
            >
              Maison de Haute Joaillerie
            </motion.p>

            {/* Hairline loading progress */}
            <div className="mt-7 h-px w-44 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-lavender via-champagne to-goldlight"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
