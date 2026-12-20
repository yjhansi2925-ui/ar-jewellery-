import React from 'react';
import { Compass, Heart, Home, ShoppingBag, Smartphone } from 'lucide-react';
import type { ViewMode } from '../types';

interface MobileBottomBarProps {
  viewMode: ViewMode;
  wishlistCount: number;
  bagCount: number;
  onChangeView: (mode: ViewMode) => void;
  onNavigateSection: (id: string) => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  viewMode,
  wishlistCount,
  bagCount,
  onChangeView,
  onNavigateSection,
  onOpenWishlist,
  onOpenBag,
}) => {
  return (
    <nav className="pb-safe fixed inset-x-3 bottom-2 z-40 rounded-full border border-white/80 bg-white/88 px-2 pt-2 shadow-luxury-lg backdrop-blur-xl sm:hidden">
      <div className="grid grid-cols-5 items-center">
        <button
          onClick={() => {
            onChangeView('web');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center gap-0.5 py-1 ${
            viewMode === 'web' ? 'text-plum' : 'text-iris'
          }`}
        >
          <Home size={18} strokeWidth={viewMode === 'web' ? 2 : 1.5} />
          <span className="text-[9px] font-medium">Home</span>
        </button>

        <button
          onClick={() => {
            onChangeView('web');
            window.setTimeout(() => onNavigateSection('collections'), 80);
          }}
          className="flex flex-col items-center gap-0.5 py-1 text-iris"
        >
          <Compass size={18} strokeWidth={1.5} />
          <span className="text-[9px] font-medium">Shop</span>
        </button>

        <button
          onClick={() => onChangeView(viewMode === 'app' ? 'web' : 'app')}
          className="flex flex-col items-center gap-0.5 py-1"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-colors ${
              viewMode === 'app' ? 'bg-champagne text-midnight' : 'bg-plum text-goldlight'
            }`}
          >
            <Smartphone size={16} />
          </span>
        </button>

        <button
          onClick={onOpenWishlist}
          className="relative flex flex-col items-center gap-0.5 py-1 text-iris"
        >
          <Heart size={18} strokeWidth={1.5} />
          {wishlistCount > 0 && (
            <span className="absolute right-3 top-0 h-3.5 min-w-[14px] rounded-full bg-royal px-1 text-[8px] font-semibold leading-[14px] text-pearl">
              {wishlistCount}
            </span>
          )}
          <span className="text-[9px] font-medium">Saved</span>
        </button>

        <button
          onClick={onOpenBag}
          className="relative flex flex-col items-center gap-0.5 py-1 text-iris"
        >
          <ShoppingBag size={18} strokeWidth={1.5} />
          {bagCount > 0 && (
            <span className="absolute right-3 top-0 h-3.5 min-w-[14px] rounded-full bg-champagne px-1 text-[8px] font-bold leading-[14px] text-midnight">
              {bagCount}
            </span>
          )}
          <span className="text-[9px] font-medium">Bag</span>
        </button>
      </div>
    </nav>
  );
};
