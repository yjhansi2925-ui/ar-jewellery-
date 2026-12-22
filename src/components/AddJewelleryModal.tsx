import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Plus, Sparkles, Upload, X } from 'lucide-react';
import type { AvailabilityStatus, CategoryKey, EditionType, MaterialType, MetalFinish, Product } from '../types';
import { ALL_CATEGORIES, MATERIAL_OPTIONS } from '../data/catalogue';

interface AddJewelleryModalProps {
  open: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
}

const STUDIO_PRESET_IMAGES: { label: string; src: string }[] = [
  { label: 'Gold Bangles', src: './images/bangles-gold-royal.jpg' },
  { label: 'Pavé Bangles', src: './images/bangles-rosegold-pave.jpg' },
  { label: 'Oval Halo Ring', src: './images/ring-oval-halo.jpg' },
  { label: 'Temple Choker', src: './images/temple-choker-gold.jpg' },
  { label: 'Emerald Drops', src: './images/earrings-emerald-lux.jpg' },
  { label: 'Solitaire Ring', src: './images/hero-ring.jpg' },
  { label: 'Pear Necklace', src: './images/hero-necklace.jpg' },
  { label: 'Luxury Watch', src: './images/watch-chronograph-1.jpg' },
];

export const AddJewelleryModal: React.FC<AddJewelleryModalProps> = ({
  open,
  onClose,
  onAddProduct,
}) => {
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryKey, 'all'>>('gold-bangles');
  const [priceUSD, setPriceUSD] = useState('2450');
  const [originalPriceUSD, setOriginalPriceUSD] = useState('2900');
  const [material, setMaterial] = useState<MaterialType>('22K Gold');
  const [edition, setEdition] = useState<EditionType>('imitation');
  const [availability, setAvailability] = useState<AvailabilityStatus>('In Stock');
  const [carat, setCarat] = useState('1.80 ctw');
  const [description, setDescription] = useState('');
  const [imageSrc, setImageSrc] = useState(STUDIO_PRESET_IMAGES[0].src);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [error, setError] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageSrc(reader.result);
        setImageUrlInput('');
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedPrice = Number(priceUSD);
    const parsedOrig = originalPriceUSD.trim() ? Number(originalPriceUSD) : undefined;

    if (!trimmedName) {
      setError('Please enter a unique jewellery name.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid price greater than zero.');
      return;
    }

    const finalImage = imageUrlInput.trim() || imageSrc;
    const discountPercent =
      parsedOrig && parsedOrig > parsedPrice
        ? Math.round(((parsedOrig - parsedPrice) / parsedOrig) * 100)
        : undefined;

    const idSlug = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const uniqueSuffix = Date.now().toString(36).slice(-4);
    const catMeta = ALL_CATEGORIES.find((c) => c.key === category);
    const defaultMetals: MetalFinish[] =
      material === 'Rose Gold'
        ? ['rose', 'champagne', 'platinum']
        : material === 'Platinum 950' || material === 'White Gold'
        ? ['platinum', 'champagne', 'rose']
        : ['champagne', 'rose', 'platinum'];

    const newProduct: Product = {
      id: `custom-${idSlug || 'piece'}-${uniqueSuffix}`,
      sku: `AR-CV-${uniqueSuffix.toUpperCase()}`,
      name: trimmedName,
      subtitle:
        subtitle.trim() ||
        `${edition === 'imitation' ? 'Imitation Real-Look · ' : ''}${catMeta?.shortLabel ?? 'Fine'} Creation`,
      collection: edition === 'imitation' ? 'Imitation Edition' : 'Private Vault',
      edition,
      platingNote:
        edition === 'imitation'
          ? 'Real-look 1-gram gold / American Diamond (CZ) imitation finish'
          : undefined,
      category,
      priceUSD: parsedPrice,
      originalPriceUSD: parsedOrig && parsedOrig > parsedPrice ? parsedOrig : undefined,
      discountPercent,
      image: finalImage,
      gallery: [finalImage],
      objectPosition: 'center center',
      imageFilter: {
        champagne: 'saturate(1.04) contrast(1.02)',
        rose: 'sepia(0.16) hue-rotate(-14deg) saturate(1.08)',
        platinum: 'saturate(0.32) brightness(1.05) contrast(1.04)',
      },
      material: [material],
      carat: carat.trim() || 'Artisan Crafted',
      clarity: 'Atelier Certified',
      purity: material,
      origin: 'AR Private Atelier',
      tag: discountPercent ? `${discountPercent}% Off` : 'New Vault Piece',
      isFeatured: false,
      isNewArrival: true,
      isTrending: true,
      popularity: 92,
      rating: 4.9,
      reviewCount: 1,
      availability,
      createdAt: new Date().toISOString().slice(0, 10),
      description:
        description.trim() ||
        `A bespoke ${trimmedName} sculpted to order in ${material}, finished with luminous hand-polishing and sealed in a lavender velvet AR coffret.`,
      craftNote: 'Individually added to your scalable AR Maison vault.',
      sizes: ['Standard', 'Small', 'Medium', 'Large', 'Custom Fit'],
      availableMetals: defaultMetals,
      colors: [material, 'Champagne Gold'],
      stockNote: `${availability} · Insured worldwide shipping`,
    };

    onAddProduct(newProduct);
    setName('');
    setSubtitle('');
    setDescription('');
    setImageUrlInput('');
    setError('');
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
            className="absolute inset-0 bg-midnight/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/80 bg-pearl p-6 shadow-luxury-lg sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-plum/10 pb-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne">
                  <Sparkles size={11} /> Unlimited Vault Studio
                </p>
                <h2 className="mt-1 font-serif text-3xl font-light italic text-plum">
                  Add New <span className="text-royal">Jewellery</span>
                </h2>
                <p className="mt-0.5 text-xs font-light text-iris">
                  Add bangles, rings, necklaces, earrings, watches, or custom pieces directly to your
                  live storefront.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-plum/10 bg-white text-plum hover:bg-silk"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Edition selector: Imitation vs Fine */}
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-plum/10 bg-silk/70 p-2">
                {(
                  [
                    { key: 'imitation', label: 'Imitation Edition (1-Gram / AD)' },
                    { key: 'fine', label: 'Fine Jewellery (18K / 22K / GIA)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setEdition(item.key);
                      if (item.key === 'imitation' && Number(priceUSD) > 500) {
                        setPriceUSD('65');
                        setOriginalPriceUSD('95');
                      } else if (item.key === 'fine' && Number(priceUSD) < 300) {
                        setPriceUSD('2450');
                        setOriginalPriceUSD('2900');
                      }
                    }}
                    className={`flex-1 rounded-xl px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      edition === item.key
                        ? item.key === 'imitation'
                          ? 'bg-champagne text-midnight shadow-sm'
                          : 'bg-plum text-goldlight shadow-sm'
                        : 'text-iris hover:text-plum'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Piece Name *
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Sovereign Kundan Gold Bangles"
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Subtitle / Style
                  </label>
                  <input
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g., 22K Hand-Carved Kada Set"
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Department
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Exclude<CategoryKey, 'all'>)}
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  >
                    {ALL_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Material
                  </label>
                  <select
                    value={material}
                    onChange={(e) => setMaterial(e.target.value as MaterialType)}
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  >
                    {MATERIAL_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Availability
                  </label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  >
                    {(['In Stock', 'Limited Edition', 'Made to Order', 'Only 2 Left', 'Low Stock'] as AvailabilityStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={priceUSD}
                    onChange={(e) => setPriceUSD(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Original Price (USD)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={originalPriceUSD}
                    onChange={(e) => setOriginalPriceUSD(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    Carat / Weight
                  </label>
                  <input
                    value={carat}
                    onChange={(e) => setCarat(e.target.value)}
                    placeholder="e.g., 32g · 22K"
                    className="mt-1.5 w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                  Product Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe craftsmanship, gemstones, styling inspiration..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-xs text-plum outline-none focus:border-champagne"
                />
              </div>

              {/* Image Picker: Upload, URL, or Studio Preset */}
              <div className="rounded-2xl border border-plum/10 bg-white/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
                    <ImagePlus size={13} className="text-royal" /> Piece Photograph
                  </p>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-plum/15 bg-silk px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum hover:border-champagne">
                    <Upload size={11} />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <img
                    src={imageUrlInput.trim() || imageSrc}
                    alt="Preview"
                    className="h-20 w-20 shrink-0 rounded-xl border border-plum/10 object-cover"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="Paste any direct image URL (https://...) or pick below"
                      className="w-full rounded-xl border border-plum/15 bg-pearl px-3 py-2 text-xs text-plum outline-none focus:border-champagne"
                    />
                    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                      {STUDIO_PRESET_IMAGES.map((preset) => (
                        <button
                          key={preset.src}
                          type="button"
                          onClick={() => {
                            setImageSrc(preset.src);
                            setImageUrlInput('');
                          }}
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors ${
                            !imageUrlInput.trim() && imageSrc === preset.src
                              ? 'border-plum bg-plum text-pearl'
                              : 'border-plum/10 bg-white text-iris hover:text-plum'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-plum/15 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:bg-silk"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glint-sweep inline-flex items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl shadow-luxury hover:bg-royal"
                >
                  <Plus size={14} className="text-goldlight" />
                  <span>Add to Vault</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
