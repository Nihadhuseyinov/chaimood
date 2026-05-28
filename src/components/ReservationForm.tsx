import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Home, Phone, User, MessageSquare, Award, Printer, CheckCircle2 } from 'lucide-react';
import { Booking } from '../types';
import { HALLS, BRANDS } from '../data';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    guestName: '',
    phone: '',
    date: '',
    time: '18:00',
    guestsCount: 2,
    hall: 'vintage_room',
    customNotes: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);

  // Load existing bookings on mount
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings');
      if (response.ok) {
        const data = await response.json();
        setActiveBookings(data.bookings || []);
      }
    } catch (err) {
      console.error('Rezervləri yükləyərkən xəta baş verdi:', err);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guestsCount' ? parseInt(value) || 2 : value,
    }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    // Native validation
    if (!formData.guestName.trim() || !formData.phone.trim() || !formData.date || !formData.time) {
      setErrorMessage('Xahiş edirik mütləq olan bütün məlumatları doldurasınız, başüvə dönüm.');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSuccessBooking(data.booking);
          // Refresh list
          fetchBookings();
          // Reset form
          setFormData({
            guestName: '',
            phone: '',
            date: '',
            time: '18:00',
            guestsCount: 2,
            hall: 'vintage_room',
            customNotes: '',
          });
        } else {
          setErrorMessage(data.error || 'Naməlum xəta baş verdi.');
        }
      } else {
        const errorData = await response.json();
        setErrorMessage(errorData.error || 'Server bağlantısında problem yarandı.');
      }
    } catch (err) {
      setErrorMessage('Rezervasiya alınarkən şəbəkə xətası yarandı, yenidən cəhd edin.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Reservation Form Card (8 cols) */}
      <div className="lg:col-span-7 bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border border-amber-500/20 p-6 md:p-8 rounded-3xl shadow-2xl relative">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-amber-400 tracking-wide mb-2 text-center lg:text-left">
          Eksklüziv Masa Rezervasiyası
        </h3>
        <p className="text-stone-300 font-sans text-xs md:text-sm mb-6 text-center lg:text-left">
          Köhnə Bakının pürrəngi dəm çayı və ləzzətli süfrəsində özünüzə, yaxınlarınıza yer ayırın.
        </p>

        <AnimatePresence mode="wait">
          {!successBooking ? (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleFormSubmit}
              className="space-y-5"
            >
              {errorMessage && (
                <div className="bg-red-950/60 border border-red-500/30 text-amber-200 text-xs md:text-sm px-4 py-3 rounded-xl font-sans text-center">
                  ⚠️ {errorMessage}
                </div>
              )}

              {/* Grid 1: Name and phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Adınız, Soyadınız *</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500/40 w-4 h-4" />
                    <input
                      type="text"
                      name="guestName"
                      required
                      placeholder="Məsələn, Nihad Həmidov"
                      value={formData.guestName}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Əlaqə Telefonu *</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500/40 w-4 h-4" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Məsələn, +994 50 123 45 67"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Grid 2: Guests, date and time */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Qonaq Sayı *</label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500/40 w-4 h-4" />
                    <input
                      type="number"
                      name="guestsCount"
                      min="1"
                      max="50"
                      required
                      value={formData.guestsCount}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Tarix *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500/40 w-4 h-4" />
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Saat *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                  >
                    {['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00', '01:00'].map((t) => (
                      <option key={t} value={t} className="bg-crimson-950 text-stone-200">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Hall Selector */}
              <div className="space-y-1.5">
                <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Salon / Guşə seçimi *</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {HALLS.map((h) => {
                    const isSelected = formData.hall === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, hall: h.id }))}
                        className={`p-3 rounded-xl border text-left transition-all duration-300 pointer-events-auto cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-400/80 text-amber-200 ring-1 ring-amber-500/30'
                            : 'bg-crimson-950/50 border-amber-500/10 text-stone-300 hover:border-amber-500/30 hover:bg-crimson-950/80'
                        }`}
                      >
                        <Home className="w-3.5 h-3.5 mb-1 text-amber-500/70" />
                        <div className="font-serif text-[11px] md:text-xs font-semibold leading-tight line-clamp-1">{h.name.split(' (')[0]}</div>
                        <div className="text-[9px] font-sans text-stone-400 mt-1">{h.capacity}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special Notes */}
              <div className="space-y-1.5">
                <label className="text-stone-300 text-xs font-serif uppercase tracking-wider block">Qeyd və Xüsusi İstəklər</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3 text-amber-500/40 w-4 h-4" />
                  <textarea
                    name="customNotes"
                    rows={3}
                    placeholder="Məsələn, ad günü bəzədilməsi, təbii kəklikotunun bol dəm edilməsi..."
                    value={formData.customNotes}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-crimson-950/80 border border-amber-500/30 rounded-xl font-sans text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3.5 rounded-full font-serif font-bold tracking-widest text-sm shadow-lg border uppercase transition-all duration-500 cursor-pointer ${
                    isLoading
                      ? 'bg-amber-600/30 text-stone-400 cursor-not-allowed border-amber-600/10'
                      : 'bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-red-950 border-amber-400 hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {isLoading ? 'Rezervasiya saxlanılır...' : 'Masanı İndidən Rezerv Et'}
                </button>
              </div>
            </motion.form>
          ) : (
            /* Successful reservation ancient parchment/ticket */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/95 to-amber-100/90 text-red-950 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl relative border-4 border-amber-600/50 overflow-hidden"
            >
              {/* Retro corners & seals */}
              <div className="absolute top-2 left-2 text-[10px] text-amber-800/20">⚜</div>
              <div className="absolute top-2 right-2 text-[10px] text-amber-800/20">⚜</div>
              <div className="absolute bottom-2 left-2 text-[10px] text-amber-800/20">⚜</div>
              <div className="absolute bottom-2 right-2 text-[10px] text-amber-800/20">⚜</div>

              {/* Absolute mock wax seal */}
              <div className="absolute right-6 top-6 w-14 h-14 bg-red-800 rounded-full flex items-center justify-center border border-red-900 shadow-md transform rotate-12 select-none pointer-events-none opacity-80">
                <span className="text-[8px] font-serif text-amber-300 font-bold uppercase tracking-wider text-center">Chai<br />Mood</span>
              </div>

              <div className="text-center space-y-2 pb-4 border-b border-amber-800/25">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h4 className="font-serif text-2xl font-bold tracking-tight text-amber-900">MASA REZERV VƏSİQƏSİ</h4>
                <p className="text-[10px] font-sans tracking-widest opacity-80">VƏSİQƏ ID: {successBooking.id.toUpperCase()}</p>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">HÖRMƏTLİ QONAQ</span>
                  <span className="font-serif text-base font-bold text-red-950">{successBooking.guestName}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">ƏLAQƏ TELEFONU</span>
                  <span className="font-sans text-sm font-semibold">{successBooking.phone}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">REZERV TARİXİ & SAAT</span>
                  <span className="font-serif font-bold text-red-950">{successBooking.date} • {successBooking.time}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">XÜSUSİ SALON</span>
                  <span className="font-sans text-xs font-semibold capitalize">
                    {HALLS.find(h => h.id === successBooking.hall)?.name.split(' (')[0] || successBooking.hall}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">QONAQ SAYI</span>
                  <span className="font-serif font-bold text-lg">{successBooking.guestsCount} nəfər</span>
                </div>
                <div>
                  <span className="block text-[10px] font-sans text-amber-900/60 uppercase font-bold">REZERV STATUSU</span>
                  <span className="inline-block mt-0.5 text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300/40 uppercase font-bold tracking-widest select-none">
                    TƏSDİQLƏNDİ
                  </span>
                </div>
              </div>

              {successBooking.customNotes && (
                <div className="bg-amber-950/5 border border-amber-800/10 rounded-lg p-3 text-xs md:text-sm text-stone-700">
                  <span className="font-serif font-bold text-amber-900 block mb-1">Qonağın Qeydi:</span>
                  <p className="italic font-sans">"{successBooking.customNotes}"</p>
                </div>
              )}

              <div className="text-stone-300 font-sans text-xs flex gap-2 justify-center pt-4 border-t border-amber-800/15">
                <button
                  onClick={() => setSuccessBooking(null)}
                  className="px-5 py-2 border border-amber-800 text-amber-900 hover:bg-amber-900 hover:text-white rounded-lg transition-all duration-300 font-serif text-xs font-semibold cursor-pointer"
                >
                  Yeni Rezervasiya Et
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Booking list History Sidebar (5 cols) */}
      <div className="lg:col-span-12 xl:col-span-5 space-y-5 bg-gradient-to-b from-crimson-900/35 to-crimson-950/65 border border-amber-500/10 p-5 rounded-3xl">
        <h4 className="font-serif text-xl tracking-wide text-amber-400 font-semibold mb-2">
          Mövcud Rezervləriniz
        </h4>
        <p className="font-sans text-[11px] text-stone-400 mb-3">
          Onlayn qeydiyyatdan keçmiş rezervasiya vərəqləri aşağıda toplanır.
        </p>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {activeBookings.length === 0 ? (
            <div className="text-center py-8 bg-crimson-950/40 rounded-xl border border-amber-500/5 text-stone-400 font-sans text-xs italic">
              Hələ ki aktiv rezerviniz tapılmadı...
            </div>
          ) : (
            activeBookings.map((b) => (
              <div
                key={b.id}
                className="bg-crimson-950/90 border border-amber-500/10 rounded-xl p-3.5 flex justify-between items-center hover:border-amber-500/25 transition-all text-xs"
              >
                <div>
                  <div className="font-serif text-amber-300 font-bold">{b.guestName}</div>
                  <div className="text-[10px] text-stone-400 font-sans mt-0.5">
                    {b.date} • {b.time} | <strong>{b.guestsCount} nəfər</strong>
                  </div>
                  <div className="text-[9px] text-amber-500/60 font-serif mt-1">
                    {HALLS.find(h => h.id === b.hall)?.name.split(' (')[0] || b.hall}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 uppercase font-semibold">
                    Aktivdir
                  </span>
                  <div className="text-[9px] font-mono text-stone-500 mt-2 select-all font-semibold">
                    #{b.id.toUpperCase()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-amber-950/20 border border-amber-500/10 rounded-xl p-3 text-[10px] leading-relaxed text-stone-300">
          <strong>📝 Qeyd:</strong> Rezervasyonlarınız dərhal təsdiqlənir. Suallarınız yarandıqda mütləq bizimlə əlaqə saxlayın: {BRANDS.phone}
        </div>
      </div>
    </div>
  );
}
