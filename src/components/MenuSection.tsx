import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, ShieldAlert, Award, Grid, Info, Sparkles, BookOpen, ExternalLink } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onSelectItem?: (item: any) => void;
}

export default function MenuSection({ onSelectItem }: MenuSectionProps) {
  const [items, setItems] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showPrintedMenu, setShowPrintedMenu] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<number>(1);

  // Fetch menu from database backend API
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/menu');
      if (res.ok) {
        const data = await res.json();
        setItems(data.menu || []);
      }
    } catch (err) {
      console.error('Menyu gətirilən zaman xəta oldu:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Direct 10 Categories + 'all'
  const categories = [
    { id: 'all', label: 'Hərbiri' },
    { id: 'Şorbalar', label: 'Şorbalar' },
    { id: 'Salatlar', label: 'Salatlar' },
    { id: 'Qarnirlər', label: 'Qarnirlər' },
    { id: 'İsti Yeməklər', label: 'İsti Yeməklər' },
    { id: 'Pizza', label: 'Pizza' },
    { id: 'Kabab', label: 'Kabab' },
    { id: 'Burger', label: 'Burger' },
    { id: 'İçkilər', label: 'İçkilər' },
    { id: 'Şirniyyat', label: 'Şirniyyat' },
    { id: 'Qəlyan', label: 'Qəlyan' }
  ];

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Construct official WhatsApp Sifariş Link
  const buildWhatsAppLink = (item: any) => {
    const number = '994501234567'; // Premium default Azerbaijani test number
    const text = encodeURIComponent(
      `Salam, ChaiMood! Menyunuzda olan "${item.name}" (${item.price.toFixed(2)} AZN) məhsulundan sifariş etmək və ya bu təam üçün masa rezervasiya etmək istəyirəm. Zəhmət olmasa köməklik göstərin!`
    );
    return `https://wa.me/${number}?text=${text}`;
  };

  // Simulated Two-Page Menu Data for the flip book popover
  const printedPage1 = [
    { name: 'Kəklikotulu Armudu Çay', price: '3.00 AZN' },
    { name: 'Xüsusi Feyxoa Limonadı', price: '6.00 AZN' },
    { name: 'Bakı Paxlavası', price: '4.50 AZN' },
    { name: 'Hil və Badamlı Şəkərbura', price: '4.00 AZN' },
    { name: 'Səfəranlı Ballı Künefe', price: '8.00 AZN' },
    { name: 'Çaşkada Klassik Qəlyan', price: '12.00 AZN' },
    { name: 'Premium Meyvə Başında Qəlyan', price: '20.00 AZN' },
    { name: 'Milki-Vaist Qəlyan seti', price: '24.00 AZN' }
  ];

  const printedPage2 = [
    { name: 'Əsl Bakı Düşbərəsi', price: '6.50 AZN' },
    { name: 'Abşeron Dovğası', price: '4.00 AZN' },
    { name: 'Toyuqlu Sezar Salatçı', price: '14.50 AZN' },
    { name: 'Ənənəvi Manqal Salatı', price: '6.00 AZN' },
    { name: 'İçərişəhər Sacüstü Quzu', price: '28.00 AZN' },
    { name: 'Sacüstü Dadlı Toyuq', price: '22.00 AZN' },
    { name: 'Quzu Tikə Kababı ocaqdan', price: '12.00 AZN' },
    { name: 'Pizza Marqarita daş sobadan', price: '13.00 AZN' }
  ];

  return (
    <div className="space-y-8">
      {/* Search, Categories Bar & Printed Menu Toggler */}
      <div className="space-y-4 bg-gradient-to-br from-crimson-900/40 to-crimson-950/80 p-5 rounded-3xl border border-amber-500/15 shadow-md">
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Menu Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500/50 w-4 h-4" />
            <input
              type="text"
              placeholder="Təam, şirniyyat və ya qəlyan axtar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-crimson-950 text-stone-200 border border-amber-500/25 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Premium Printed Menu Toggler Box */}
          <button
            onClick={() => {
              setShowPrintedMenu(true);
              setActivePage(1);
            }}
            className="w-full md:w-auto px-5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 border border-amber-500/25 transition-all text-xs font-serif font-bold flex items-center justify-center gap-2 pointer-events-auto cursor-pointer shadow"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>📖 Çap Menyu Səhifələri (2 Səhifəli)</span>
          </button>
        </div>

        {/* 10 Category filters */}
        <div className="flex gap-2.5 overflow-x-auto w-full pb-2 scrollbar-none border-t border-amber-500/10 pt-3">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full font-serif text-xs md:text-sm transition-all duration-300 pointer-events-auto cursor-pointer border ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-red-950 font-bold border-amber-400 shadow-md'
                    : 'bg-crimson-950/60 text-stone-300 hover:text-amber-400 border-amber-500/10 hover:border-amber-500/25'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of digital menu items */}
      {isLoading ? (
        <div className="text-center py-20 animate-pulse">
          <div className="w-8 h-8 rounded-full border-2 border-t-amber-500 border-r-transparent animate-spin mx-auto mb-4" />
          <p className="font-serif text-stone-400 text-sm">Zərif menyu yüklənir...</p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-gradient-to-br from-crimson-900/60 to-crimson-950/90 border border-amber-500/10 rounded-2xl p-5 hover:border-amber-500/35 transition-all flex flex-col justify-between shadow-lg relative group overflow-hidden"
              >
                {/* Gold watermark icon */}
                <div className="absolute right-3 bottom-3 text-amber-500/5 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110">
                  <Sparkles size={110} />
                </div>

                <div>
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <span className="text-[9px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase font-sans font-semibold tracking-wider">
                      {item.category}
                    </span>
                    {item.isPopular && (
                      <span className="flex items-center gap-1 text-[9px] bg-red-500/20 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20 uppercase font-sans font-bold select-none whitespace-nowrap">
                        <Flame className="w-2.5 h-2.5 text-amber-500" /> Sevimli
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg text-amber-100 font-bold tracking-wide group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-stone-300 font-sans text-xs line-clamp-3 mb-4 leading-relaxed mt-1.5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags?.map((tag: string) => (
                      <span
                        key={tag}
                        className="text-[9px] bg-crimson-950 text-stone-400 px-2 py-0.5 rounded border border-amber-500/5 font-sans"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2.5 border-t border-amber-500/10 mt-auto">
                  <span className="font-serif font-extrabold text-amber-400 text-base md:text-lg">
                    {item.price > 0 ? `${item.price.toFixed(2)} AZN` : 'Hörmətli qonaqlara Pulsuz'}
                  </span>
                  
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="flex items-center gap-1 text-xs font-serif text-amber-400 hover:text-amber-100 border border-amber-400/20 hover:border-amber-400/50 px-3 py-1.5 rounded-lg bg-crimson-950/30 hover:bg-amber-500/10 transition-all cursor-pointer pointer-events-auto"
                  >
                    <Info className="w-3.5 h-3.5" /> Ətraflı bax
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center py-20 bg-crimson-950/40 rounded-2xl border border-dashed border-amber-500/10 text-stone-400">
              <ShieldAlert className="w-10 h-10 text-amber-500/30 mx-auto mb-3 animate-pulse" />
              <p className="font-serif text-lg text-amber-200">Axtardığınız təam tapılmadı</p>
              <p className="font-sans text-xs pt-1">Digər kənd yeməklərimizə və ya kəklikotulu çay dəmimizə nəzər yetirin.</p>
            </div>
          )}
        </motion.div>
      )}

      {/* Item Detail Modal with functional WhatsApp ordering button */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm pointer-events-auto"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              className="bg-gradient-to-b from-crimson-900 to-crimson-950 border-2 border-amber-400 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gold header element */}
              <div className="h-1.5 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600" />
              
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-sans text-amber-500 border border-amber-500/20 px-2.5 py-0.5 rounded bg-amber-950/40 uppercase tracking-wider">
                    {selectedItem.category}
                  </span>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="text-stone-400 hover:text-amber-400 font-sans text-lg focus:outline-none cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-amber-200 leading-tight">
                    {selectedItem.name}
                  </h3>
                  <p className="font-serif text-xl font-bold text-amber-400">
                    {selectedItem.price > 0 ? `${selectedItem.price.toFixed(2)} AZN` : 'Hörmətli qonaqlara Pulsuz'}
                  </p>
                </div>

                <div className="border-t border-b border-amber-500/10 py-4 font-sans text-sm text-stone-200 leading-relaxed">
                  {selectedItem.description}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedItem.tags?.map((tag: string) => (
                    <span
                      key={tag}
                      className="text-xs bg-crimson-950 text-amber-300 border border-amber-500/10 px-2.5 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-[11px] font-sans text-stone-400 italic text-center sm:text-left">
                    * Süfrəyə can sağlığı və doğma Bakı qonaqpərvərliyi daxildir.
                  </div>
                  <a
                    href={buildWhatsAppLink(selectedItem)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-serif font-bold text-xs uppercase px-5 py-2.5 rounded-lg hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 shadow"
                  >
                    <span>Sifariş Et (WhatsApp)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Two-Page Printed Menu Simulator Modal */}
      <AnimatePresence>
        {showPrintedMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md pointer-events-auto"
            onClick={() => setShowPrintedMenu(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-[#1e1713] border-4 border-[#c9a76d] max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button details */}
              <button
                onClick={() => setShowPrintedMenu(false)}
                className="absolute top-4 right-4 text-amber-500 hover:text-amber-300 text-lg cursor-pointer"
              >
                ✕
              </button>

              {/* Decorative headers stamp */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-amber-500/15">
                <span className="font-serif text-amber-500 text-sm tracking-widest font-extrabold uppercase">⚜ CHAIMOOD RESTAURANT ⚜</span>
                <h4 className="font-serif italic text-amber-200 text-base">Orijinal Qədimi Çap Menyu Vərəqləri</h4>
                
                {/* Pages Toggle */}
                <div className="flex justify-center gap-2 pt-2">
                  <button
                    onClick={() => setActivePage(1)}
                    className={`px-4 py-1 rounded font-serif text-xs uppercase font-extrabold tracking-wider border transition-all ${
                      activePage === 1
                        ? 'bg-[#c9a76d] text-stone-900 border-[#c9a76d]'
                        : 'bg-transparent text-stone-400 border-amber-500/20'
                    }`}
                  >
                    Səhifə 1: İçkilər, Şirniyyat & Qəlyan
                  </button>
                  <button
                    onClick={() => setActivePage(2)}
                    className={`px-4 py-1 rounded font-serif text-xs uppercase font-extrabold tracking-wider border transition-all ${
                      activePage === 2
                        ? 'bg-[#c9a76d] text-stone-900 border-[#c9a76d]'
                        : 'bg-transparent text-stone-400 border-amber-500/20'
                    }`}
                  >
                    Səhifə 2: Yeməklər, Salatlar & Kabab
                  </button>
                </div>
              </div>

              {/* Sheet content styled with vintage fonts like old Baku menu papers */}
              <div className="py-6 min-h-[350px] flex flex-col justify-between">
                <div className="space-y-4">
                  {activePage === 1 ? (
                    <div className="space-y-4">
                      <h5 className="font-serif text-center text-amber-400 text-sm tracking-widest uppercase font-bold">--- ÇAY SÜFRƏSİ, ŞİRNYYAT və QƏLYAN ---</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {printedPage1.map((item, index) => (
                          <div key={index} className="flex justify-between border-b border-[#c9a76d]/15 pb-1 font-serif text-xs text-stone-300">
                            <span>{item.name}</span>
                            <span className="text-[#c9a76d] font-bold">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h5 className="font-serif text-center text-amber-400 text-sm tracking-widest uppercase font-bold">--- LƏZİZ MİLLİ MƏTBƏXİMİZ və SOBA ---</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {printedPage2.map((item, index) => (
                          <div key={index} className="flex justify-between border-b border-[#c9a76d]/15 pb-1 font-serif text-xs text-stone-300">
                            <span>{item.name}</span>
                            <span className="text-[#c9a76d] font-bold">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center pt-6 border-t border-amber-500/10 text-[10px] font-mono text-amber-500/60 leading-relaxed uppercase">
                  * Bakı şəhəri mülki süfrə mədəniyyətinin sirli sədaları. Sevdiyiniz təamı həm də rəqəmsal menyudan seçib cəld sifariş edə bilərsiniz.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
