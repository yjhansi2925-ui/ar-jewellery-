import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, Smartphone } from 'lucide-react';
import { StarGlyph } from './StarGlyph';

interface FooterProps {
  onOpenApp: () => void;
  onNavigateSection: (id: string) => void;
  onBookViewing: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenApp,
  onNavigateSection,
  onBookViewing,
}) => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-midnight px-4 pb-28 pt-20 text-pearl md:px-8 md:pb-12 md:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#472185]/30 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Newsletter card */}
        <div className="dark-glass mb-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-7 md:flex-row md:items-center md:p-10">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-goldlight">
              <StarGlyph size={10} /> The Private Letter
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light italic text-pearl sm:text-4xl">
              First previews of limited creations.
            </h3>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setJoined(true);
            }}
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1.5 backdrop-blur-md"
          >
            <Mail size={15} className="ml-3 shrink-0 text-lavender" />
            <input
              type="email"
              required
              disabled={joined}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={joined ? 'Welcome to the Maison circle' : 'your@email.com'}
              className="w-full bg-transparent text-xs text-pearl outline-none placeholder:text-mist/60"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-goldlight px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-midnight transition-transform hover:scale-105"
            >
              {joined ? (
                <>
                  <Check size={12} /> Joined
                </>
              ) : (
                <>
                  Join <ArrowRight size={12} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 border-b border-white/12 pb-14 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-champagne/40 text-goldlight">
                <StarGlyph size={14} />
              </span>
              <span className="font-serif text-2xl italic tracking-[0.06em]">Calysse</span>
            </div>
            <p className="mt-4 max-w-xs text-xs font-light leading-relaxed text-mist/70">
              Maison de Haute Joaillerie crafting luminous diamonds in silk-soft lavender velvet
              presentations since 1928.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
              Maison
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-mist/80">
              {[
                { label: 'Collections', id: 'collections' },
                { label: 'Nocturne Edit', id: 'nocturne' },
                { label: 'Savoir-Faire', id: 'atelier' },
                { label: 'Lookbook', id: 'lookbook' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => onNavigateSection(l.id)}
                    className="transition-colors hover:text-goldlight"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
              Experience
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-mist/80">
              <li>
                <button
                  onClick={onOpenApp}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-goldlight"
                >
                  <Smartphone size={12} /> Interactive Mobile App
                </button>
              </li>
              <li>
                <button
                  onClick={onBookViewing}
                  className="transition-colors hover:text-goldlight"
                >
                  Private Salon Viewing
                </button>
              </li>
              <li className="text-mist/60">Installable PWA (iOS & Android)</li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
              Salons
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-mist/75">
              <li>14 Place Vendôme, Paris</li>
              <li>28 Rue du Rhône, Geneva</li>
              <li>MI Road Atelier, Jaipur</li>
            </ul>
          </div>
        </div>

        {/* Monumental watermark */}
        <div className="mt-10 select-none overflow-hidden text-center">
          <p className="font-serif text-[clamp(4.5rem,17vw,14rem)] font-light italic leading-[0.82] tracking-[0.06em] text-white/[0.06]">
            Calysse
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-mist/50 sm:flex-row">
          <p>© 2026 Calysse — The UI Challenge Jewellery Showcase</p>
          <p className="inline-flex items-center gap-2">
            <span>Web & Mobile App Concept</span>
            <Instagram size={13} className="text-goldlight/70" />
          </p>
        </div>
      </div>
    </footer>
  );
};
