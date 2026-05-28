import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Calendar, 
  Coffee, 
  Image as ImageIcon, 
  TrendingUp, 
  Trash2, 
  Check, 
  Plus, 
  DollarSign, 
  ShieldAlert, 
  Lock, 
  Unlock,
  Clock,
  Filter,
  CheckCircle,
  XCircle,
  Tag
} from 'lucide-react';
import { HALLS } from '../data';

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Active Admin Tabs
  const [adminTab, setAdminTab] = useState<'bookings' | 'menu' | 'gallery' | 'stats'>('bookings');

  // Backend state storage
  const [bookings, setBookings] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [galleryItems, setGalleryItems] = useState<any[]>([]);

  // Form states for creating new Menu Item
  const [newMenuItem, setNewMenuItem] = useState({
    name: '',
    category: 'İçkilər',
    price: '',
    description: '',
    isPopular: false,
    tags: ''
  });

  // Form states for creating new Gallery Image
  const [newGalleryItem, setNewGalleryItem] = useState({
    title: '',
    category: 'Atmosfer',
    src: ''
  });

  // Stats Counters
  const [stats, setStats] = useState({
    totalBookings: 0,
    confirmedCount: 0,
    pendingCount: 0,
    totalGuests: 0
  });

  // Filters
  const [bookingFilter, setBookingFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  const [menuFilter, setMenuFilter] = useState<string>('all');

  useEffect(() => {
    if (isAuthenticated) {
      loadAllAdminData();
    }
  }, [isAuthenticated]);

  const loadAllAdminData = async () => {
    await Promise.all([
      fetchBookings(),
      fetchMenu(),
      fetchGallery()
    ]);
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch('/api/bookings');
      if (res.ok) {
        const data = await res.json();
        const list = data.bookings || [];
        setBookings(list);
        
        // Calculate basic business metrics
        const total = list.length;
        const confirmed = list.filter((b: any) => b.status === 'confirmed').length;
        const pending = list.filter((b: any) => b.status === 'pending').length;
        const guests = list.reduce((acc: number, b: any) => acc + (b.guestsCount || 0), 0);
        
        setStats({
          totalBookings: total,
          confirmedCount: confirmed,
          pendingCount: pending,
          totalGuests: guests
        });
      }
    } catch (e) {
      console.error('Rezervasiyalar gətirilərkən səhv oldu:', e);
    }
  };

  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      if (res.ok) {
        const data = await res.json();
        setMenuItems(data.menu || []);
      }
    } catch (e) {
      console.error('Menyu gətirilərkən səhv oldu:', e);
    }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/gallery');
      if (res.ok) {
        const data = await res.json();
        setGalleryItems(data.gallery || []);
      }
    } catch (e) {
      console.error('Qalereya yüklənərkən səhv oldu:', e);
    }
  };

  // Auth passcode click
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode === 'chaimood2026') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Yanlış admin şifrəsi daxil edilmişdir, qonşu. Zəhmət olmasa yenidən yoxlayın.');
    }
  };

  // Update Booking Status API
  const updateBookingStatus = async (id: string, status: 'confirmed' | 'cancelled') => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await fetchBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete booking API
  const deleteBooking = async (id: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Add Menu Item API
  const handleAddMenu = async (e: FormEvent) => {
    e.preventDefault();
    if (!newMenuItem.name || !newMenuItem.price) return;

    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newMenuItem,
          price: parseFloat(newMenuItem.price)
        })
      });
      if (res.ok) {
        setNewMenuItem({
          name: '',
          category: 'İçkilər',
          price: '',
          description: '',
          isPopular: false,
          tags: ''
        });
        await fetchMenu();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete Menu Item API
  const deleteMenuItem = async (id: string) => {
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchMenu();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Add Image API
  const handleAddGallery = async (e: FormEvent) => {
    e.preventDefault();
    if (!newGalleryItem.title || !newGalleryItem.src) return;

    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGalleryItem)
      });
      if (res.ok) {
        setNewGalleryItem({
          title: '',
          category: 'Atmosfer',
          src: ''
        });
        await fetchGallery();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete Image API
  const deleteGalleryItem = async (id: string) => {
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchGallery();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Filter Bookings logic
  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === 'all') return true;
    return b.status === bookingFilter;
  });

  // Filter Menu logic
  const filteredMenuItems = menuItems.filter((m) => {
    if (menuFilter === 'all') return true;
    return m.category === menuFilter;
  });

  const categoriesList = [
    'Şorbalar', 'Salatlar', 'Qarnirlər', 'İsti Yeməklər', 'Pizza', 'Kabab', 'Burger', 'İçkilər', 'Şirniyyat', 'Qəlyan'
  ];

  /* ---------------- Auth Verification Screen ---------------- */
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-gradient-to-br from-crimson-900 to-crimson-950 border-4 border-amber-500/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-amber-500/10 rounded-full blur-xl" />
        <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-amber-500/10 rounded-full blur-xl" />

        <div className="text-center space-y-4 relative z-10">
          <div className="w-16 h-16 rounded-full bg-amber-500/15 border-2 border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <h3 className="font-serif text-2xl font-bold text-amber-200">
            ChaiMood Rəhbərlik Girişi
          </h3>
          <p className="font-sans text-xs text-stone-300">
            Masa rezervlərini, daxili rəqəmsal menyunu və qalereyanı idarəetmək üçün gizli admin şifrəsini rampa edin.
          </p>

          <form onSubmit={handleLogin} className="space-y-4 pt-4 text-left">
            {authError && (
              <div className="bg-red-950/60 border border-red-500/20 text-amber-300 p-3 rounded-xl flex items-center gap-2 text-xs font-sans">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-semibold">Gizli Parol *</label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Parolu bura yazın..."
                className="w-full px-4 py-2.5 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-sm focus:outline-none focus:border-amber-400 text-center tracking-widest font-extrabold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-serif font-bold text-sm tracking-widest uppercase transition-all duration-300 pointer-events-auto cursor-pointer"
            >
              🔐 Giriş elə
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ---------------- Authenticated Panel Layout ---------------- */
  return (
    <div className="space-y-8 animate-fade-in relative z-20">
      
      {/* Top Welcome Title area */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-crimson-900/50 to-crimson-950/90 border border-amber-500/15 p-5 rounded-3xl gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 text-2xl">
            👑
          </div>
          <div>
            <h2 className="font-serif text-xl md:text-2xl font-bold text-amber-200">Rəhbərlik İş Masası (Baku Admin)</h2>
            <p className="font-sans text-[11px] text-stone-400">Xoş gəldiniz, Əmi! Bütün müştəri axını və ticarət data nəzarətiniz altındadır.</p>
          </div>
        </div>

        <button
          onClick={() => setIsAuthenticated(false)}
          className="px-4.5 py-1.8 hover:bg-red-900/10 border border-red-500/25 text-red-400 rounded-full text-xs font-serif transition-colors pointer-events-auto cursor-pointer flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5" /> Kilidlə
        </button>
      </div>

      {/* Business Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-gradient-to-br from-crimson-900/40 to-crimson-950/70 p-4 border border-amber-500/10 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-sans text-stone-400 uppercase tracking-wider font-bold">Ümumi Rezerv</div>
            <div className="font-serif text-xl md:text-2xl font-extrabold text-amber-100">{stats.totalBookings}</div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-gradient-to-br from-crimson-900/40 to-crimson-950/70 p-4 border border-amber-500/10 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-sans text-stone-400 uppercase tracking-wider font-bold">Təsdiqləndi</div>
            <div className="font-serif text-xl md:text-2xl font-extrabold text-emerald-400">{stats.confirmedCount}</div>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-gradient-to-br from-crimson-900/40 to-crimson-950/70 p-4 border border-amber-500/10 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-sans text-stone-400 uppercase tracking-wider font-bold">Gözləyir</div>
            <div className="font-serif text-xl md:text-2xl font-extrabold text-amber-400">{stats.pendingCount}</div>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-gradient-to-br from-crimson-900/40 to-crimson-950/70 p-4 border border-amber-500/10 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-sans text-stone-400 uppercase tracking-wider font-bold">Sifarişçi Qonaqlar</div>
            <div className="font-serif text-xl md:text-2xl font-extrabold text-amber-100">{stats.totalGuests} nəfər</div>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-amber-500/15 justify-center md:justify-start gap-1 pb-1">
        {[
          { id: 'bookings', label: '📞 Masa Rezervləri', icon: Users },
          { id: 'menu', label: '📖 Menyu Redaktoru (CRUD)', icon: Coffee },
          { id: 'gallery', label: '🖼 Qalereya İdarəçiliyi', icon: ImageIcon },
          { id: 'stats', label: '📊 Biznes Analizləri', icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-4.5 py-2 rounded-t-xl transition-all border-l border-r border-t text-xs md:text-sm font-serif pointer-events-auto cursor-pointer ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500/35 text-amber-200 font-bold'
                  : 'border-transparent text-stone-400 hover:text-amber-300'
              }`}
            >
              <Icon className="w-4 h-4 text-amber-500/80" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Tab Panels */}
      <div className="min-h-[400px]">
        {/* Tab 1: Bookings Management */}
        {adminTab === 'bookings' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-crimson-950 p-4 rounded-xl border border-amber-500/10">
              <div className="font-serif font-bold text-amber-200">Rezervasiyaları Süzgəclə:</div>
              <div className="flex gap-1.5 overflow-x-auto select-none">
                {['all', 'pending', 'confirmed', 'cancelled'].map((flt) => {
                  const isSelected = bookingFilter === flt;
                  return (
                    <button
                      key={flt}
                      onClick={() => setBookingFilter(flt as any)}
                      className={`px-3 py-1 text-[11px] font-sans uppercase font-bold tracking-widest rounded transition-colors pointer-events-auto cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 text-red-950'
                          : 'bg-crimson-900/40 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {flt === 'all' ? 'Hamısı' : flt === 'pending' ? 'Gözləyir' : flt === 'confirmed' ? 'Uğurlu' : 'Ləğvli'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-amber-500/10 bg-crimson-950/80 shadow-2xl">
              <table className="w-full text-left font-sans text-xs border-collapse">
                <thead>
                  <tr className="bg-amber-950/40 font-serif text-amber-300 text-xs border-b border-amber-500/10 uppercase tracking-wider">
                    <th className="p-3.5">Müştəri adı</th>
                    <th className="p-3.5">Telefon</th>
                    <th className="p-3.5">Tarix & Saat</th>
                    <th className="p-3.5">Salon / Masa</th>
                    <th className="p-3.5 text-center">Nəfər</th>
                    <th className="p-3.5">Müştəri Qeydi</th>
                    <th className="p-3.5 text-center">Status</th>
                    <th className="p-3.5 text-center">Əməliyyatlar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-500/5 text-stone-200">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-crimson-900/15 transition-colors">
                      <td className="p-3.5 font-bold">{b.guestName}</td>
                      <td className="p-3.5 font-mono">{b.phone}</td>
                      <td className="p-3.5 font-semibold">{b.date} & {b.time}</td>
                      <td className="p-3.5 capitalize">
                        {HALLS.find(h => h.id === b.hall)?.name.split(' (')[0] || b.hall}
                      </td>
                      <td className="p-3.5 text-center font-bold">{b.guestsCount}</td>
                      <td className="p-3.5 max-w-xs truncate italic text-stone-400" title={b.customNotes}>{b.customNotes || '-'}</td>
                      <td className="p-3.5 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider capitalize ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                            : b.status === 'cancelled'
                            ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                            : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                        }`}>
                          {b.status === 'confirmed' ? 'Təsdiqləndi' : b.status === 'cancelled' ? 'Ləğv olundu' : 'Gözləyir'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center justify-center gap-1.5">
                          {b.status === 'pending' && (
                            <button
                              onClick={() => updateBookingStatus(b.id, 'confirmed')}
                              className="p-1 px-2.5 rounded bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer pointer-events-auto text-[10px]"
                              title="Təsdiqlə"
                            >
                              Təsdiq
                            </button>
                          )}
                          {b.status !== 'cancelled' && (
                            <button
                              onClick={() => updateBookingStatus(b.id, 'cancelled')}
                              className="p-1 px-2.5 rounded bg-red-600/15 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white transition-colors cursor-pointer pointer-events-auto text-[10px]"
                              title="Ləğv et"
                            >
                              Ləğv
                            </button>
                          )}
                          <button
                            onClick={() => deleteBooking(b.id)}
                            className="p-1 rounded text-stone-500 hover:text-red-400 hover:bg-crimson-950 transition-colors cursor-pointer pointer-events-auto"
                            title="Tam Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-12 text-center text-stone-400 font-sans italic">
                        Rezervasiya qeydi tapılmadı.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Menu CRUD Management */}
        {adminTab === 'menu' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Create Menu form (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-crimson-900 to-crimson-950 border-2 border-amber-500/15 p-5 rounded-2xl shadow-xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-amber-200">
                ✦ Yeni Təam Əlavə Et
              </h3>
              <form onSubmit={handleAddMenu} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Təamın Adı *</label>
                  <input
                    type="text"
                    required
                    value={newMenuItem.name}
                    onChange={(e) => setNewMenuItem({...newMenuItem, name: e.target.value})}
                    placeholder="Məsələn, Quzu Saçı, Toyoqlu Qutab..."
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-stone-300 font-serif block">Kateqoriya *</label>
                    <select
                      value={newMenuItem.category}
                      onChange={(e) => setNewMenuItem({...newMenuItem, category: e.target.value})}
                      className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400"
                    >
                      {categoriesList.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-stone-300 font-serif block">Qiymət (AZN) *</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newMenuItem.price}
                      onChange={(e) => setNewMenuItem({...newMenuItem, price: e.target.value})}
                      placeholder="12.50"
                      className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Açıqlama / Tərkibi</label>
                  <textarea
                    rows={3}
                    value={newMenuItem.description}
                    onChange={(e) => setNewMenuItem({...newMenuItem, description: e.target.value})}
                    placeholder="Milli soba qovrulması, fərəhli kənd reyhanları..."
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Həştəqlər / Teqlər (vergüllə)</label>
                  <input
                    type="text"
                    value={newMenuItem.tags}
                    onChange={(e) => setNewMenuItem({...newMenuItem, tags: e.target.value})}
                    placeholder="Milli, İsti, Soba"
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex items-center gap-2 py-1 select-none">
                  <input
                    type="checkbox"
                    id="isPopular"
                    checked={newMenuItem.isPopular}
                    onChange={(e) => setNewMenuItem({...newMenuItem, isPopular: e.target.checked})}
                    className="accent-amber-500 cursor-pointer"
                  />
                  <label htmlFor="isPopular" className="text-stone-300 font-serif cursor-pointer">Müştəri sevimlisi tərcihi (Flame badge)</label>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-serif font-bold text-xs uppercase tracking-wider transition-all cursor-pointer pointer-events-auto"
                >
                  ➕ Menyuya daxil et
                </button>
              </form>
            </div>

            {/* List Menu items & Delete functionality (7 cols) */}
            <div className="lg:col-span-7 bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border border-amber-500/10 p-5 rounded-2xl shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pb-3 border-b border-amber-500/10">
                <h3 className="font-serif text-lg font-bold text-amber-200">Menyu Siyahısı</h3>
                <select
                  value={menuFilter}
                  onChange={(e) => setMenuFilter(e.target.value)}
                  className="px-3 py-1 bg-crimson-950 border border-amber-500/20 text-xs text-stone-100 rounded-lg focus:outline-none"
                >
                  <option value="all">Bütün Kateqoriyalar</option>
                  {categoriesList.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5 max-h-[450px] overflow-y-auto pr-1">
                {filteredMenuItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-crimson-950/80 border border-amber-500/10 rounded-xl flex justify-between items-start gap-4 hover:border-amber-500/25 transition-all text-xs"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-extrabold text-amber-300 text-sm">{item.name}</span>
                        <span className="text-[9px] bg-amber-500/15 text-amber-400 px-1.5 py-0.2 rounded border border-amber-500/10 uppercase">{item.category}</span>
                      </div>
                      <p className="text-[11px] text-stone-400 leading-normal line-clamp-2">{item.description}</p>
                      <div className="text-[11px] font-serif font-bold text-amber-400">{item.price.toFixed(2)} AZN</div>
                    </div>

                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      className="p-1.5 rounded-lg bg-red-900/10 text-red-400 border border-red-500/15 hover:bg-red-9 hover:text-white transition-all cursor-pointer pointer-events-auto self-center"
                      title="Menyudan Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {filteredMenuItems.length === 0 && (
                  <div className="text-center py-12 text-stone-400 italic">
                    Heç bir yemək və ya içki daxil edilməyib.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Gallery CRUD Management */}
        {adminTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Create Image form (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-crimson-900 to-crimson-950 border-2 border-amber-500/15 p-5 rounded-2xl shadow-xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-amber-200">
                ✦ Yeni Şəkil yüklə
              </h3>
              <form onSubmit={handleAddGallery} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Şəkil Başlığı / Adı *</label>
                  <input
                    type="text"
                    required
                    value={newGalleryItem.title}
                    onChange={(e) => setNewGalleryItem({...newGalleryItem, title: e.target.value})}
                    placeholder="Məsələn, Çaygah Dəstgahı Terasda..."
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Kateqoriya *</label>
                  <select
                    value={newGalleryItem.category}
                    onChange={(e) => setNewGalleryItem({...newGalleryItem, category: e.target.value})}
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none"
                  >
                    <option value="İnteryer">İnteryer</option>
                    <option value="Yeməklər">Yeməklər</option>
                    <option value="Atmosfer">Atmosfer</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-serif block">Şəkil Keçid Linki (HTTPS URL) *</label>
                  <input
                    type="url"
                    required
                    value={newGalleryItem.src}
                    onChange={(e) => setNewGalleryItem({...newGalleryItem, src: e.target.value})}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-3 py-2 bg-crimson-950 text-stone-100 border border-amber-500/20 rounded-xl focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-serif font-bold text-xs uppercase tracking-wider transition-all cursor-pointer pointer-events-auto"
                >
                  🖼 Qalereyaya Yüklə
                </button>
              </form>
            </div>

            {/* List and CRUD Gallery Cards (7 cols) */}
            <div className="lg:col-span-7 bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border border-amber-500/10 p-5 rounded-2xl shadow-xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-amber-200">Mövcud Qalereya Şəkilləri</h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[450px] overflow-y-auto pr-1">
                {galleryItems.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative group aspect-square rounded-xl overflow-hidden border border-amber-500/15"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                      <span className="text-[8px] bg-amber-500 text-red-950 px-1 rounded uppercase w-fit block font-bold font-sans">
                        {photo.category}
                      </span>
                      
                      <div className="space-y-1">
                        <p className="text-[9px] font-bold text-[#c9a76d] leading-tight font-serif truncate">{photo.title}</p>
                        <button
                          onClick={() => deleteGalleryItem(photo.id)}
                          className="w-full py-1 text-[9px] uppercase font-bold tracking-wider bg-red-600/80 text-white rounded cursor-pointer pointer-events-auto hover:bg-red-700 transition"
                        >
                          Şəkli Sil
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Statistika (Business info and Analytics) */}
        {adminTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Business Popularity breakdown */}
            <div className="bg-gradient-to-b from-crimson-900 to-crimson-950 border border-amber-500/10 p-5 rounded-2xl shadow-xl space-y-4">
              <h4 className="font-serif text-amber-200 font-bold text-base flex items-center gap-1.5 border-b border-amber-500/10 pb-3">
                🔱 Ən Çox Baxılan Kateqoriyalar (Popularity %)
              </h4>
              <div className="space-y-4 pt-1 font-sans text-xs">
                {[
                  { name: 'Kəklikotu & Armudu Çay süfrələri', val: 94, color: 'from-amber-400 to-amber-600' },
                  { name: 'Sacüstü Quzu & Kömürdə Kabablar', val: 86, color: 'from-red-400 to-red-600' },
                  { name: 'Sevimli Dumanlı Şamaxı Qəlyanları', val: 75, color: 'from-purple-400 to-purple-600' },
                  { name: 'Paxlava & Şirniyyat Dəstgahları', val: 68, color: 'from-yellow-400 to-yellow-600' },
                  { name: 'Daş Soba Pizzaları & Salatalar', val: 56, color: 'from-emerald-400 to-emerald-600' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-stone-200">{stat.name}</span>
                      <span className="font-mono text-amber-400 text-xs">{stat.val}%</span>
                    </div>
                    {/* Visual Progress bar */}
                    <div className="w-full h-2.5 bg-crimson-950 rounded-full overflow-hidden border border-amber-500/5">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${stat.color} transition-all duration-1000`}
                        style={{ width: `${stat.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Hall Bookings Load breakdown */}
            <div className="bg-gradient-to-b from-crimson-900 to-crimson-950 border border-amber-500/10 p-5 rounded-2xl shadow-xl space-y-4">
              <h4 className="font-serif text-amber-200 font-bold text-base flex items-center gap-1.5 border-b border-amber-500/10 pb-3">
                ⛪ Salonların Gündəlik Yük dərəcəsi %
              </h4>
              <div className="space-y-4 pt-1 font-sans text-xs">
                {[
                  { name: 'Ana Salon (Vintage Room)', load: 88 },
                  { name: 'Bəy Otağı (VIP Room 1)', load: 95 },
                  { name: 'Şirvanşah Otağı (VIP Room 2)', load: 70 },
                  { name: 'Açıq hava Terası (Outdoor)', load: 82 }
                ].map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-stone-200">{stat.name}</span>
                      <span className="font-mono text-amber-400 text-xs">{stat.load}% load</span>
                    </div>
                    {/* Visual load metric progress */}
                    <div className="w-full h-2.5 bg-crimson-950 rounded-full overflow-hidden border border-amber-500/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-1000"
                        style={{ width: `${stat.load}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
