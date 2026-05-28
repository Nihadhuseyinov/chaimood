import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, ZoomIn, Eye, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
}

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch gallery on mount
  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/gallery');
      if (res.ok) {
        const data = await res.json();
        setItems(data.gallery || []);
      }
    } catch (err) {
      console.error('Qalereyanı yükləyərkən xəta:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ['all', 'İnteryer', 'Yeməklər', 'Atmosfer'];

  const filteredItems = items.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category.toLowerCase() === activeFilter.toLowerCase();
  });

  const openLightbox = (indexInFiltered: number) => {
    // We want the correct index of the item from the filtered list in items state
    const selectedItem = filteredItems[indexInFiltered];
    const indexInAll = items.findIndex((item) => item.id === selectedItem.id);
    if (indexInAll !== -1) {
      setLightboxIndex(indexInAll);
    }
  };

  const nextSlide = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
    }
  };

  const prevSlide = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
    }
  };

  return (
    <div className="space-y-8">
      {/* Description & Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-4">
        <span className="text-xs text-amber-500 font-sans tracking-widest font-bold uppercase block">
          ✦ VİZUAL SƏYAHƏT
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-amber-100 font-bold tracking-tight">
          Bizim Qalereyamız
        </h2>
        <p className="font-sans text-xs md:text-sm text-stone-300 leading-relaxed">
          Közdə demlənən pürrəngi çaylarımızın dumu, qoz ağacından oyma nərdlərin parıltısı və ustadlarımızın mürəkkəb əl işi süfrə təamlarını yaxından seyr edin.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const isSelected = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4.5 py-1.5 rounded-full font-serif text-xs md:text-sm tracking-wide transition-all border pointer-events-auto cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-red-950 font-bold border-amber-400 shadow-md'
                  : 'bg-crimson-950/60 text-stone-300 border-amber-500/10 hover:border-amber-500/30 hover:text-amber-300'
              }`}
            >
              {cat === 'all' ? 'Hərbiri' : cat}
            </button>
          );
        })}
      </div>

      {/* Gallery Masonry Layout */}
      {isLoading ? (
        <div className="text-center py-20 animate-pulse">
          <div className="w-8 h-8 rounded-full border-2 border-t-amber-500 border-r-transparent animate-spin mx-auto mb-4" />
          <p className="font-serif text-stone-400 text-sm">Şəkillər gətirilir...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-amber-500/10 shadow-lg aspect-5/4 hover:border-amber-500/40 transition-colors"
              >
                {/* Image item */}
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />

                {/* Elegant overlay hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-crimson-950/90 via-crimson-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-[10px] bg-amber-500 text-red-950 px-2 py-0.5 rounded-full font-sans font-bold uppercase tracking-widest w-fit mb-2">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-base font-bold text-amber-200">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-1">
                    <ZoomIn className="w-3.5 h-3.5 text-amber-500" /> Büyütmək mərkəzi
                  </div>
                </div>

                {/* Subtle border accent */}
                <div className="absolute inset-2 border border-amber-500/0 group-hover:border-amber-500/20 rounded-xl transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center py-20 bg-crimson-950/40 rounded-2xl border border-dashed border-amber-500/10 text-stone-400 font-sans text-sm">
              Bu kateqoriya üçün şəkil tapılmadı.
            </div>
          )}
        </div>
      )}

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 pointer-events-auto"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider Controls */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-4 md:left-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-4 md:right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Slide Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[75vh] w-full h-full flex items-center justify-center relative p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={items[lightboxIndex].src}
                alt={items[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-lg border border-amber-500/20 shadow-2xl"
              />
            </motion.div>

            {/* Photo Info Bottom Tag */}
            <div
              className="mt-6 text-center space-y-1 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs text-amber-500 font-sans tracking-widest font-semibold uppercase">
                {items[lightboxIndex].category}
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-amber-200">
                {items[lightboxIndex].title}
              </h3>
              <p className="font-mono text-[10px] text-stone-400">
                {lightboxIndex + 1} / {items.length} Şəkil
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
