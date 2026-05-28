import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Sparkles, 
  Compass, 
  CalendarCheck, 
  MessageSquare, 
  Calendar,
  Menu,
  X,
  Lock,
  Heart
} from 'lucide-react';
import MenuSection from './components/MenuSection';
import ReservationForm from './components/ReservationForm';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import AdminPanel from './components/AdminPanel';
import AmiOracle from './components/AmiOracle';
import NardDiceGame from './components/NardDiceGame';
import { BRANDS, HALLS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'about' | 'gallery' | 'reservation' | 'contact' | 'games' | 'ami' | 'admin'>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Listen to window scroll to turn transparent navbar into a blurred dark luxury bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Ana Səhifə' },
    { id: 'menu', label: 'Menyu' },
    { id: 'about', label: 'Haqqımızda' },
    { id: 'gallery', label: 'Qalereya' },
    { id: 'reservation', label: 'Rezervasiya' },
    { id: 'contact', label: 'Əlaqə' },
    { id: 'games', label: 'Nərd Oyunu' },
    { id: 'ami', label: 'Çayçı Əmi' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans selection:bg-[#c9a96e] selection:text-black pb-12 relative overflow-x-hidden pt-20">
      
      {/* Decorative Ornate Gold Top Header Accent Line */}
      <div className="h-1.5 bg-gradient-to-r from-[#8b4513] via-[#c9a96e] to-[#8b4513] fixed top-0 left-0 right-0 z-50 shadow-md" />

      {/* FIXED NAVBAR (Height 80px / h-20) */}
      <nav className={`fixed top-1.5 left-0 right-0 h-20 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0a0abd] backdrop-blur-md border-b border-[#c9a96e]/20 shadow-lg' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Logo (Serif "ChaiMood" in brand gold #c9a96e) */}
          <button 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className="font-serif font-extrabold text-[#c9a96e] text-2xl tracking-tight leading-none flex flex-col items-start cursor-pointer pointer-events-auto"
          >
            <span>ChaiMood</span>
            <span className="text-[9px] font-sans tracking-widest text-[#d4a574] uppercase mt-0.5">Baku Spirit</span>
          </button>

          {/* Desktop Links: Uppercase, letter-spacing 2px, golden hover under-animation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id as any)}
                  className={`text-xs font-serif uppercase tracking-[2px] transition-all relative py-2 pointer-events-auto cursor-pointer ${
                    isActive 
                      ? 'text-[#c9a96e] font-extrabold' 
                      : 'text-[#f5f5f5]/80 hover:text-[#c9a96e]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c9a96e]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            {/* Admin Key Button */}
            <button
              onClick={() => setActiveTab('admin')}
              className={`p-2 rounded-lg border transition-all text-xs font-serif leading-none uppercase pointer-events-auto cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#c9a96e] border-[#c9a96e] text-black font-bold'
                  : 'border-[#c9a96e]/30 text-[#c9a96e] hover:bg-[#c9a96e]/10'
              }`}
              title="Admin İş Masası"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#c9a96e]/20 text-[#c9a96e] focus:outline-none pointer-events-auto cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-21 px-6 py-6 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-[#c9a96e]/20 z-30 lg:hidden font-serif uppercase tracking-widest text-sm space-y-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2 border-b border-[#c9a96e]/5 block ${
                  activeTab === link.id ? 'text-[#c9a96e] font-bold' : 'text-[#f5f5f5]/80'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            {/* Admin Key */}
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className={`w-full py-2.5 rounded-lg border text-xs text-center border-[#c9a96e] font-serif block tracking-[2px] transition-all uppercase ${
                activeTab === 'admin' ? 'bg-[#c9a96e] text-black font-extrabold' : 'text-[#c9a96e]'
              }`}
            >
              🔐 Admin girişi
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 space-y-12 mt-6">

        {/* Dynamic Nav Tabs Panels rendering */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            
            {/* Tab: Home */}
            {activeTab === 'home' && (
              <motion.div
                key="tab-home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-16"
              >
                {/* Full-screen styled Video Background Hero Banner */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-[#121212]/50 to-[#1a1a1a]/90 border-2 border-[#c9a96e]/20 p-6 md:p-10 rounded-3xl relative overflow-hidden group shadow-2xl min-h-[480px]">
                  
                  {/* Hero video layout */}
                  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                    <video
                      autoPlay
                      loop
                      playsInline
                      className="w-full h-full object-cover scale-105 filter brightness-[0.85] contrast-[1.05]"
                    >
                      <source src="/assets/videos/bg.mp4" type="video/mp4" />
                      Yüklənir...
                    </video>
                    {/* Minimal retro overlay for gentle contrast */}
                    <div className="absolute inset-0 bg-[#0a0a0a]/15" />
                  </div>

                  <div className="lg:col-span-7 space-y-6 relative z-10">
                    <span className="flex items-center gap-1.5 text-xs text-[#c9a96e] font-sans tracking-[3px] font-bold uppercase drop-shadow">
                      <Sparkles className="w-4 h-4 text-[#c9a96e] animate-pulse" /> KÖHNƏ BAKININ SEVİMLİ RUHU
                    </span>
                    <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold text-[#f5f5f5] tracking-tight leading-none drop-shadow">
                      Köhnə Bakının Ruhu, Müasir Tədqiq
                    </h2>
                    <p className="font-sans text-stone-200 text-sm md:text-base leading-relaxed drop-shadow">
                      ChaiMood sadəcə bir çayxana deyil, dostlarla, yaxınlarla şirin söhbətlər edib naxışlı nərdtaxtada zər atmaq, közdə qəlyanın tüstüsündə pürrəngi kəklikotunu dadmaq yeridir. Hər guşəmiz Bakının qoz-fındıqlı qədim məhəllələrini xatırladır.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="bg-[#0a0a0a]/80 p-4 rounded-xl border border-[#c9a96e]/15 space-y-2 backdrop-blur-sm">
                        <Clock className="w-5 h-5 text-[#c9a96e]" />
                        <div className="font-serif font-bold text-[#c9a96e] text-sm">Açılış Saatlarımız</div>
                        <div className="font-sans text-stone-300 text-xs">{BRANDS.hours}</div>
                      </div>
                      <div className="bg-[#0a0a0a]/80 p-4 rounded-xl border border-[#c9a96e]/15 space-y-2 backdrop-blur-sm">
                        <Phone className="w-5 h-5 text-[#c9a96e]" />
                        <div className="font-serif font-bold text-[#c9a96e] text-sm">Rezervasiya Xətti</div>
                        <div className="font-sans text-stone-300 text-xs">{BRANDS.phone}</div>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-4">
                      <button
                        onClick={() => setActiveTab('menu')}
                        className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4a574] hover:from-[#d4a574] hover:to-[#c9a96e] text-black font-serif font-bold text-sm tracking-wide shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        Menyuya İndidən Bax
                      </button>
                      <button
                        onClick={() => setActiveTab('reservation')}
                        className="px-7 py-3.5 rounded-full border border-[#c9a96e]/50 hover:border-[#c9a96e] text-[#c9a96e] hover:text-white font-serif font-bold text-sm tracking-wide transition-all cursor-pointer backdrop-blur-sm bg-black/20 hover:scale-105 active:scale-95"
                      >
                        Masa Rezerv Et
                      </button>
                    </div>
                  </div>

                  {/* Luxury display card and image */}
                  <div className="lg:col-span-5 relative z-10">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#c9a96e]/30 relative group">
                      <img
                        src="/src/assets/images/baku_tea_hero_1779903374066.png"
                        alt="ChaiMood Armudu Tea set"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/80 border border-[#c9a96e]/20 rounded-xl p-3 text-center">
                        <span className="font-serif italic text-amber-200 text-xs block">
                          Bizim Əla Pürrəngi Çaygah Dəstgahımız
                        </span>
                      </div>
                    </div>
                    {/* Gold Badge */}
                    <div className="absolute -top-3 -right-3 bg-[#c9a96e] text-black text-[10px] tracking-wider uppercase font-sans font-extrabold px-3.5 py-1.5 rounded-full shadow-md transform rotate-6 border border-white/20 select-none">
                      Milli Kolorit
                    </div>
                  </div>
                </div>

                {/* Halls/Salons Section */}
                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#c9a96e]">Möhtəşəm Retro Zallarımız</h3>
                    <p className="font-sans text-xs md:text-sm text-stone-400">Restoranımızda fərqli guşələr və otaqlar qonaqları gözləyir.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {HALLS.map((hall) => (
                      <div
                        key={hall.id}
                        className={`bg-gradient-to-b ${hall.bg} border border-[#c9a96e]/10 p-5 rounded-2xl space-y-4 hover:border-[#c9a96e]/35 transition-all duration-300 shadow flex flex-col justify-between`}
                      >
                        <div>
                          <div className="w-10 h-10 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/30 flex items-center justify-center font-serif text-[#c9a96e] font-bold mb-3">
                            👑
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-serif font-bold text-[#c9a96e] text-base">{hall.name.split(' (')[0]}</h4>
                            <span className="font-sans text-[10px] text-stone-400 block font-semibold uppercase tracking-wider">{hall.capacity}</span>
                          </div>
                          <p className="font-sans text-xs text-stone-300 leading-relaxed mt-2 line-clamp-4">
                            {hall.description}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setActiveTab('reservation');
                          }}
                          className="mt-4 py-2 w-full text-center rounded bg-[#c9a96e]/10 hover:bg-[#c9a96e]/20 text-[#c9a96e] text-[11px] font-serif uppercase tracking-widest transition-colors pointer-events-auto cursor-pointer border border-[#c9a96e]/20"
                        >
                          Seç & Rezerv Et
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instagram Highlights list */}
                <div className="bg-[#121212]/50 border border-[#c9a96e]/15 p-6 rounded-3xl space-y-6">
                  <h3 className="font-serif text-xl md:text-2xl text-[#c9a96e] font-bold tracking-tight text-center">
                    Bizim Highlights Xatirələrimiz
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    {[
                      { title: 'MENYU', desc: 'Ləziz təamların tam siyahısı', icon: '📖', tab: 'menu' },
                      { title: 'Təamlar', desc: 'Soba Pizzaları, Saclar', icon: '🍕', tab: 'menu' },
                      { title: 'Şirniyyat', desc: 'Bakı Paxlavası', icon: '🌙', tab: 'menu' },
                      { title: 'Qəlyan', desc: 'Çaşkada əla dumanlar', icon: '💨', tab: 'menu' },
                      { title: 'Qonaqlar', desc: 'Dost qucaqlaşmaları', icon: '📸', tab: 'reservation' },
                      { title: 'Oyunlar', desc: 'Nərdtaxta, Domino', icon: '🎲', tab: 'games' }
                    ].map((st, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTab(st.tab as any)}
                        className="bg-[#0a0a0a]/80 hover:bg-[#c9a96e]/10 border border-[#c9a96e]/10 p-4 rounded-xl text-center space-y-2 pointer-events-auto cursor-pointer flex flex-col items-center justify-center hover:scale-105 transition-all group"
                      >
                        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0a0a0a] to-[#121212] border border-[#c9a96e]/40 flex items-center justify-center text-2xl group-hover:border-[#c9a96e] transition-colors shadow-lg">
                          {st.icon}
                        </div>
                        <span className="font-serif font-bold text-amber-200 text-xs block group-hover:text-[#c9a96e] transition-colors pt-1 uppercase tracking-wide">
                          {st.title}
                        </span>
                        <span className="font-sans text-[9px] text-stone-400 leading-tight block">
                          {st.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* Tab: Menu */}
            {activeTab === 'menu' && (
              <motion.div
                key="tab-menu"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <MenuSection onSelectItem={() => setActiveTab('reservation')} />
              </motion.div>
            )}

            {/* Tab: About us */}
            {activeTab === 'about' && (
              <motion.div
                key="tab-about"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <AboutSection />
              </motion.div>
            )}

            {/* Tab: Gallery */}
            {activeTab === 'gallery' && (
              <motion.div
                key="tab-gallery"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GallerySection />
              </motion.div>
            )}

            {/* Tab: Reservation */}
            {activeTab === 'reservation' && (
              <motion.div
                key="tab-reservation"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center max-w-2xl mx-auto space-y-2 mb-80 md:mb-8">
                  <span className="text-xs text-[#c9a96e] font-sans tracking-widest font-bold uppercase block">
                    ✦ SÜRƏTLİ REZERV
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl text-amber-100 font-bold tracking-tight">Sürətli Masa Qeydiyyatı</h2>
                  <p className="font-sans text-xs md:text-sm text-stone-300 leading-relaxed">
                    Eksklüziv gedişləriniz, ad günləriniz və ya pürrəngi qonaqlıqlarınız üçün mütləq şəkildə masa və salon rezervinizi indidən burdan saxlayın.
                  </p>
                </div>

                <ReservationForm />
              </motion.div>
            )}

            {/* Tab: Contact */}
            {activeTab === 'contact' && (
              <motion.div
                key="tab-contact"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <ContactSection />
              </motion.div>
            )}

            {/* Tab: Games */}
            {activeTab === 'games' && (
              <motion.div
                key="tab-games"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                <div className="text-center space-y-2 mb-6">
                  <span className="text-xs text-[#c9a96e] font-sans tracking-widest font-bold uppercase block">✦ ŞEŞ-QOŞA SƏDASI</span>
                  <h2 className="font-serif text-3xl text-amber-100 font-bold tracking-tight">Əsl Çayxana Oyunları</h2>
                  <p className="font-sans text-xs md:text-sm text-stone-300 leading-relaxed">
                    Çayxanamızda dostlarınız ilə birlikdə pulsuz milli palıd oyma Nərd və Domino kirayələrindən istifadə edə bilərsiniz. Aşağıda xüsusi virtual şeş-qoşa zərimizi fırlat bəxtini yoxla!
                  </p>
                </div>

                <NardDiceGame />
              </motion.div>
            )}

            {/* Tab: AI Chatbot "Çayçı Əmi" */}
            {activeTab === 'ami' && (
              <motion.div
                key="tab-ami"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                <div className="text-center space-y-2 mb-6">
                  <span className="text-xs text-[#c9a96e] font-sans tracking-widest font-bold uppercase block">✦ AĞSAQQAL MƏSLƏHƏTİ</span>
                  <h2 className="font-serif text-3xl text-amber-100 font-bold tracking-tight">İçərişəhər Çayçı Əmisi ilə Həmsöhbət Ol</h2>
                  <p className="font-sans text-xs md:text-sm text-[#f5f5f5] leading-relaxed">
                    Bizim ağsaqqal, mehriban Çayçı Əmimiz süni intellekt köməyi ilə bütün suallarınızı Bakı ləhcəsində şirin-şirin cavablandıracaq! Heç kimsə sualını verməkdən çəkinməsin.
                  </p>
                </div>

                <AmiOracle />
              </motion.div>
            )}

            {/* Tab: Admin Panel */}
            {activeTab === 'admin' && (
              <motion.div
                key="tab-admin"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <AdminPanel />
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

      {/* Footer styled similarly to high-end vintage theme */}
      <footer className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-[#c9a96e]/15 text-center text-xs text-stone-400 space-y-4 font-sans relative">
        <p className="font-serif text-[#c9a96e] font-bold text-sm tracking-[3px] uppercase">{BRANDS.name}</p>
        <p className="max-w-md mx-auto leading-relaxed text-[#f5f5f5]/70">
          Bakı şəhəri, Binəqədi rayonu, Əli İsazadə küçəsi. | Telefon xəttimiz: {BRANDS.phone}
        </p>
        
        {/* Decorative gold logo element */}
        <div className="text-[#c9a96e]/40 text-sm select-none">✦ 🏛 ✦</div>

        <div className="flex flex-wrap justify-center gap-4 text-[10px] text-stone-500 pt-1 uppercase tracking-wider">
          <button onClick={() => setActiveTab('home')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Ana Səhifə</button>
          <span>•</span>
          <button onClick={() => setActiveTab('menu')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Menyu</button>
          <span>•</span>
          <button onClick={() => setActiveTab('about')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Haqqımızda</button>
          <span>•</span>
          <button onClick={() => setActiveTab('gallery')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Qalereya</button>
          <span>•</span>
          <button onClick={() => setActiveTab('reservation')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Rezervasiya</button>
          <span>•</span>
          <button onClick={() => setActiveTab('contact')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer">Əlaqə</button>
          <span>•</span>
          <button onClick={() => setActiveTab('admin')} className="hover:text-[#c9a96e] pointer-events-auto cursor-pointer font-bold">Rəhbərlik paneli</button>
        </div>

        <p className="text-[10px] text-stone-600 pt-2 flex items-center justify-center gap-1">
          <span>© {new Date().getFullYear()} ChaiMood Baku. Handcrafted with traditional warmth, Old Baku spirit</span>
          <Heart className="w-2.5 h-2.5 text-red-700 fill-red-700" />
        </p>
      </footer>
    </div>
  );
}
