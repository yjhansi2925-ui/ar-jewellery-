import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Plus, Sparkles, Upload, X } from 'lucide-react';
import type { CategoryKey, Product } from '../types';
import { PRODUCTS } from '../data/catalogue';

interface AddJewelleryModalProps {
  open: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
  nextNumber: number;
}

const STUDIO_PRESETS = PRODUCTS.slice(0, 8).map((p) => ({
  label: p.name,
  image: p.image,
}));

export const AddJewelleryModal: React.FC<AddJewelleryModalProps> = ({
  open,
  onClose,
  onAddProduct,
  nextNumber,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryKey, 'all'>>('rings');
  const [priceUSD, setPriceUSD] = useState('3950');
  const [carat, setCarat] = useState('2.20 ctw');
  const [purity, setPurity] = useState('18K Champagne Gold');
  const [origin, setOrigin] = useState('Place Vendôme, Paris');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(PRODUCTS[0].image);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const categoryLabels: Record<Exclude<CategoryKey, 'all'>, string> = {
    rings: '1. Rings',
    necklaces: '2. Necklaces',
    earrings: '3. Earrings',
    bracelets: '4. Bracelets',
    bridal: '5. Bridal',
    'high-jewellery': '6. High Jewellery',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const price = Math.max(50, Number(priceUSD) || 2500);
    const product: Product = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      subtitle: 'Custom Added Creation',
      collection: `${categoryLabels[category]} · Custom`,
      category,
      priceUSD: price,
      image,
      objectPosition: 'center center',
      imageFilter: {
        champagne: 'saturate(1.04) contrast(1.02)',
        rose: 'sepia(0.14) hue-rotate(-12deg) saturate(1.08)',
        platinum: 'saturate(0.38) brightness(1.04)',
      },
      carat: carat.trim() || 'Custom Spec',
      clarity: 'Atelier Graded',
      purity: purity.trim() || '18K Gold',
      origin: origin.trim() || 'AR Studio',
      tag: 'Custom',
      description:
        description.trim() ||
        'Bespoke piece added directly to the live AR jewellery showcase with unlimited custom inventory support.',
      craftNote: 'Saved locally in your browser across Web & Mobile App views.',
      sizes:
        category === 'rings' || category === 'bridal'
          ? ['5', '6', '7', '8']
          : ['Standard Size', 'Custom Fit'],
      availableMetals: ['champagne', 'rose', 'platinum'],
      stockNote: 'Custom added · Ready to preview',
    };

    onAddProduct(product);
    setName('');
    setDescription('');
    onClose();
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
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[2rem] border border-white/75 bg-pearl shadow-luxury-lg"
          >
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne">
                  <Sparkles size={12} /> Unlimited Inventory · No. {String(nextNumber).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-2xl italic text-plum">Add Custom Jewellery</h3>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-plum/10 bg-white text-plum hover:bg-silk"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {/* Image upload or preset picker */}
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-plum">
                  Piece Photo (Upload Any Image or Pick Studio)
                </label>
                <div className="mt-2 flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-plum/10 bg-silk">
                    <img src={image} alt="Preview" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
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
                      className="inline-flex w-fit items-center gap-2 rounded-full border border-plum/20 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum hover:border-champagne hover:bg-silk"
                    >
                      <Upload size={12} /> Upload From Device
                    </button>
                    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                      {STUDIO_PRESETS.map((preset) => (
                        <button
                          type="button"
                          key={preset.image}
                          onClick={() => setImage(preset.image)}
                          title={preset.label}
                          className={`h-8 w-8 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                            image === preset.image ? 'border-plum scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={preset.image} alt={preset.label} className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                    Jewellery Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Royal Amethyst Crown"
                    className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Exclude<CategoryKey, 'all'>)}
                    className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  >
                    <option value="rings">1. Rings</option>
                    <option value="necklaces">2. Necklaces</option>
                    <option value="earrings">3. Earrings</option>
                    <option value="bracelets">4. Bracelets</option>
                    <option value="bridal">5. Bridal</option>
                    <option value="high-jewellery">6. High Jewellery</option>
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
                    className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                    Carat / Weight
                  </label>
                  <input
                    value={carat}
                    onChange={(e) => setCarat(e.target.value)}
                    placeholder="2.20 ctw"
                    className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                    Metal / Purity
                  </label>
                  <input
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                    placeholder="18K Gold"
                    className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                  Atelier Origin
                </label>
                <input
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="mt-1.5 w-full rounded-full border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-plum">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the gemstone cut, silk presentation, or inspiration..."
                  className="mt-1.5 w-full resize-none rounded-2xl border border-plum/15 bg-white px-4 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                />
              </div>

              <button
                type="submit"
                className="glint-sweep flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-luxury hover:bg-royal"
              >
                <Plus size={15} />
                <span>Add to Live AR Catalogue</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[10px] text-iris">
                <ImagePlus size={12} className="text-champagne" />
                Add unlimited pieces — auto-converts across all 20 currencies!
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
