import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  ImagePlus,
  Layers,
  Link2,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { CategoryKey, Product } from '../types';

interface PinterestImportModalProps {
  open: boolean;
  onClose: () => void;
  onAddProducts: (products: Product[]) => void;
  onRemoveProduct: (id: string) => void;
  onClearAll: () => void;
  importedPins: Product[];
}

const PINTEREST_BOARDS = [
  {
    title: 'Diamond Solitaire Rings',
    subtitle: 'Cathedral, oval & emerald cuts',
    url: 'https://www.pinterest.com/search/pins/?q=luxury%20diamond%20solitaire%20ring%20editorial',
    category: 'rings' as const,
  },
  {
    title: 'Gold & Pearl Necklaces',
    subtitle: 'Pear drops, layered chains & collars',
    url: 'https://www.pinterest.com/search/pins/?q=luxury%20gold%20diamond%20necklace%20aesthetic',
    category: 'necklaces' as const,
  },
  {
    title: 'Drop & Stud Earrings',
    subtitle: 'Pear halos, chandeliers & hoops',
    url: 'https://www.pinterest.com/search/pins/?q=fine%20jewellery%20diamond%20drop%20earrings',
    category: 'earrings' as const,
  },
  {
    title: 'Tennis Bracelets & Bangles',
    subtitle: 'Sculpted gold cuffs & diamond lines',
    url: 'https://www.pinterest.com/search/pins/?q=luxury%20diamond%20tennis%20bracelet%20gold%20bangle',
    category: 'bracelets' as const,
  },
  {
    title: 'Bridal Jewellery Sets',
    subtitle: 'Eternity stacks & royal trousseau',
    url: 'https://www.pinterest.com/search/pins/?q=bridal%20fine%20jewellery%20set%20luxury',
    category: 'bridal' as const,
  },
  {
    title: 'Emerald & Sapphire Couture',
    subtitle: 'High jewellery museum pieces',
    url: 'https://www.pinterest.com/search/pins/?q=haute%20joaillerie%20emerald%20sapphire%20necklace',
    category: 'high-jewellery' as const,
  },
];

const CATEGORY_LABEL: Record<Exclude<CategoryKey, 'all'>, string> = {
  rings: 'Rings',
  necklaces: 'Necklaces',
  earrings: 'Earrings',
  bracelets: 'Bracelets',
  bridal: 'Bridal',
  'high-jewellery': 'High Jewellery',
};

function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\/.+/i.test(trimmed) || trimmed.startsWith('data:image/');
}

export const PinterestImportModal: React.FC<PinterestImportModalProps> = ({
  open,
  onClose,
  onAddProducts,
  onRemoveProduct,
  onClearAll,
  importedPins,
}) => {
  const [tab, setTab] = useState<'single' | 'bulk' | 'boards'>('single');

  // Single pin state
  const [imageUrl, setImageUrl] = useState('');
  const [pinUrl, setPinUrl] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryKey, 'all'>>('necklaces');
  const [priceUSD, setPriceUSD] = useState('4200');
  const [carat, setCarat] = useState('2.10 ctw');
  const [purity, setPurity] = useState('18K Champagne Gold');
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  // Bulk import state
  const [bulkUrls, setBulkUrls] = useState('');
  const [bulkCategory, setBulkCategory] = useState<Exclude<CategoryKey, 'all'>>('rings');
  const [bulkPrefix, setBulkPrefix] = useState('Atelier Pin');
  const [bulkBasePrice, setBulkBasePrice] = useState('3800');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidImageUrl(imageUrl)) {
      setError('Paste a direct Pinterest image URL (e.g. https://i.pinimg.com/...) or upload a saved image.');
      return;
    }
    const cleanTitle = title.trim() || `Curated ${CATEGORY_LABEL[category].slice(0, -1) || 'Piece'}`;
    const product: Product = {
      id: `pin-${Date.now()}`,
      name: cleanTitle,
      subtitle: 'Curated from Pinterest',
      collection: `${CATEGORY_LABEL[category]} · Pin Edit`,
      category,
      priceUSD: Math.max(50, Number(priceUSD) || 4200),
      image: imageUrl.trim(),
      objectPosition: 'center center',
      imageFilter: {
        champagne: 'saturate(1.03) contrast(1.02)',
        rose: 'sepia(0.14) hue-rotate(-12deg) saturate(1.08)',
        platinum: 'saturate(0.35) brightness(1.04)',
      },
      carat: carat.trim() || 'Fine Cut',
      clarity: 'Pinterest Curation',
      purity: purity.trim() || '18K Gold',
      origin: 'Pinterest Inspiration',
      tag: 'Pin Edit',
      description:
        'Imported directly from Pinterest into your live AR jewellery showcase, complete with metal tone switching, loupe zoom, and multi-currency pricing.',
      craftNote: 'Saved locally in your browser across Web & Mobile App views.',
      sizes:
        category === 'rings' || category === 'bridal'
          ? ['5', '6', '7', '8']
          : ['Standard Size', 'Custom Fit'],
      availableMetals: ['champagne', 'rose', 'platinum'],
      stockNote: 'Curated inspiration piece',
      pinUrl: /^https?:\/\/.+/i.test(pinUrl.trim()) ? pinUrl.trim() : undefined,
      source: 'pinterest',
    };

    onAddProducts([product]);
    setImageUrl('');
    setPinUrl('');
    setTitle('');
    setError('');
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = bulkUrls
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^https?:\/\/.+/i.test(l));

    if (lines.length === 0) {
      setError('Paste at least one direct image URL (https://i.pinimg.com/...), one per line.');
      return;
    }

    const base = Math.max(100, Number(bulkBasePrice) || 3800);
    const created: Product[] = lines.map((url, idx) => ({
      id: `pin-bulk-${Date.now()}-${idx}`,
      name: `${bulkPrefix.trim() || 'Atelier Pin'} · ${String.fromCharCode(65 + (idx % 26))}${idx >= 26 ? idx : ''}`,
      subtitle: 'Imported via Pinterest Bulk',
      collection: `${CATEGORY_LABEL[bulkCategory]} · Pin Edit`,
      category: bulkCategory,
      priceUSD: Math.round((base + idx * 340) / 10) * 10,
      image: url,
      objectPosition: 'center center',
      imageFilter: {
        champagne: 'saturate(1.03) contrast(1.02)',
        rose: 'sepia(0.14) hue-rotate(-12deg) saturate(1.08)',
        platinum: 'saturate(0.35) brightness(1.04)',
      },
      carat: `${(1.4 + (idx % 6) * 0.35).toFixed(2)} ctw`,
      clarity: 'Pinterest Curation',
      purity: idx % 2 === 0 ? '18K Champagne Gold' : '950 Pure Platinum',
      origin: 'Pinterest Inspiration',
      tag: 'Pin Edit',
      description:
        'Bulk-imported from your Pinterest inspiration links directly into the live AR jewellery gallery.',
      craftNote: 'Saved persistently in your browser across Web & Mobile App views.',
      sizes:
        bulkCategory === 'rings' || bulkCategory === 'bridal'
          ? ['5', '6', '7', '8']
          : ['Standard Size', 'Custom Fit'],
      availableMetals: ['champagne', 'rose', 'platinum'],
      stockNote: 'Curated inspiration piece',
      source: 'pinterest',
    }));

    onAddProducts(created);
    setBulkUrls('');
    setError('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/65 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-white/75 bg-pearl shadow-luxury-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B82034]">
                  <Sparkles size={12} /> Pinterest Integration
                </p>
                <h3 className="font-serif text-2xl italic text-plum">
                  Import Unlimited Jewellery Pins
                </h3>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum/10 bg-white text-plum hover:bg-silk"
                aria-label="Close Pinterest modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1.5 border-b border-plum/10 bg-silk/60 px-6 py-2.5">
              {[
                { id: 'single' as const, label: 'Single Pin / Upload', icon: ImagePlus },
                { id: 'bulk' as const, label: 'Bulk Import (Unlimited)', icon: Layers },
                { id: 'boards' as const, label: 'Explore Pinterest Boards', icon: Link2 },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    setTab(id);
                    setError('');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    tab === id
                      ? 'bg-plum text-pearl shadow-sm'
                      : 'text-iris hover:bg-white/80 hover:text-plum'
                  }`}
                >
                  <Icon size={12} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {error && (
                <p className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                  {error}
                </p>
              )}

              {/* TAB 1: SINGLE PIN */}
              {tab === 'single' && (
                <form onSubmit={handleSingleSubmit} className="space-y-4">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-plum/20 bg-silk sm:w-36">
                      {isValidImageUrl(imageUrl) ? (
                        <img
                          src={imageUrl}
                          alt="Pin preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="p-3 text-center text-[10px] text-iris">
                          <ImagePlus size={20} className="mx-auto mb-1 text-lavender" />
                          Live Preview
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-center gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                          Pinterest Image URL (`i.pinimg.com`)
                        </label>
                        <input
                          value={imageUrl.startsWith('data:') ? '' : imageUrl}
                          onChange={(e) => {
                            setImageUrl(e.target.value);
                            setError('');
                          }}
                          placeholder="https://i.pinimg.com/736x/..."
                          className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-white px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum hover:border-champagne hover:bg-silk"
                        >
                          <Upload size={12} /> Or Upload Saved Pin
                        </button>
                        <span className="text-[10px] text-iris">
                          Right-click any pin on Pinterest → <em>Copy image address</em>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Piece Name
                      </label>
                      <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Marquise Pearl Drop"
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as Exclude<CategoryKey, 'all'>)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      >
                        {Object.entries(CATEGORY_LABEL).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Price (USD)
                      </label>
                      <input
                        type="number"
                        min={50}
                        value={priceUSD}
                        onChange={(e) => setPriceUSD(e.target.value)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Carat / Weight
                      </label>
                      <input
                        value={carat}
                        onChange={(e) => setCarat(e.target.value)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Metal
                      </label>
                      <input
                        value={purity}
                        onChange={(e) => setPurity(e.target.value)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                      Original Pinterest Pin Link (Optional)
                    </label>
                    <input
                      value={pinUrl}
                      onChange={(e) => setPinUrl(e.target.value)}
                      placeholder="https://www.pinterest.com/pin/..."
                      className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                    />
                  </div>

                  <button
                    type="submit"
                    className="glint-sweep flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury hover:bg-royal"
                  >
                    <Plus size={15} />
                    <span>Add Pinterest Piece to Collection</span>
                  </button>
                </form>
              )}

              {/* TAB 2: BULK IMPORT */}
              {tab === 'bulk' && (
                <form onSubmit={handleBulkSubmit} className="space-y-4">
                  <div className="rounded-2xl border border-champagne/40 bg-goldlight/15 p-3.5 text-xs leading-relaxed text-plum">
                    Paste <strong>unlimited direct image URLs</strong> (one per line) copied from
                    Pinterest (`https://i.pinimg.com/...`) to import an entire board at once.
                  </div>

                  <textarea
                    rows={6}
                    value={bulkUrls}
                    onChange={(e) => {
                      setBulkUrls(e.target.value);
                      setError('');
                    }}
                    placeholder={`https://i.pinimg.com/736x/...\nhttps://i.pinimg.com/736x/...\nhttps://i.pinimg.com/originals/...`}
                    className="w-full resize-none rounded-2xl border border-plum/15 bg-white p-4 font-mono text-[11px] text-plum outline-none placeholder:text-iris/50 focus:border-champagne"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Board Category
                      </label>
                      <select
                        value={bulkCategory}
                        onChange={(e) =>
                          setBulkCategory(e.target.value as Exclude<CategoryKey, 'all'>)
                        }
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      >
                        {Object.entries(CATEGORY_LABEL).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Title Prefix
                      </label>
                      <input
                        value={bulkPrefix}
                        onChange={(e) => setBulkPrefix(e.target.value)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                        Base Price (USD)
                      </label>
                      <input
                        type="number"
                        min={50}
                        value={bulkBasePrice}
                        onChange={(e) => setBulkBasePrice(e.target.value)}
                        className="mt-1 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="glint-sweep flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury hover:bg-royal"
                  >
                    <Layers size={15} />
                    <span>Import All Pasted Pins</span>
                  </button>
                </form>
              )}

              {/* TAB 3: CURATED PINTEREST BOARDS */}
              {tab === 'boards' && (
                <div className="space-y-3">
                  <p className="text-xs font-light leading-relaxed text-iris">
                    Open any curated luxury Pinterest feed below, right-click any photo →{' '}
                    <strong className="font-semibold text-plum">Copy image address</strong>, then
                    paste it into <em>Single Pin</em> or <em>Bulk Import</em>.
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PINTEREST_BOARDS.map((board) => (
                      <a
                        key={board.title}
                        href={board.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-plum/10 bg-white/85 p-4 transition-all hover:border-champagne hover:bg-white hover:shadow-glass"
                      >
                        <div className="min-w-0">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B82034]">
                            {CATEGORY_LABEL[board.category]}
                          </p>
                          <p className="mt-0.5 truncate font-serif text-lg italic text-plum">
                            {board.title}
                          </p>
                          <p className="truncate text-[11px] text-iris">{board.subtitle}</p>
                        </div>
                        <ExternalLink
                          size={15}
                          className="shrink-0 text-iris transition-colors group-hover:text-plum"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Already Imported Pins Strip */}
              {importedPins.length > 0 && (
                <div className="mt-6 border-t border-plum/10 pt-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                      Imported Pins ({importedPins.length})
                    </p>
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-600 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {importedPins.map((pin) => (
                      <div
                        key={pin.id}
                        className="flex items-center gap-2 rounded-xl border border-plum/10 bg-white p-1.5"
                      >
                        <img
                          src={pin.image}
                          alt={pin.name}
                          className="h-10 w-10 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-medium text-plum">{pin.name}</p>
                          <p className="text-[9px] text-iris">{CATEGORY_LABEL[pin.category]}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveProduct(pin.id)}
                          aria-label={`Remove ${pin.name}`}
                          className="rounded-full p-1 text-iris hover:bg-silk hover:text-rose-600"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
