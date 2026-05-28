import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Compass, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  const BRANDS = {
    address: 'Bakı şəhəri, Binəqədi rayonu, Əli İsazadə küçəsi',
    phone: '+994 50 123 45 67',
    hours: 'Hər gün: 10:00 - 02:00',
    email: 'info@chaimood.baku',
    instagramUrl: 'https://instagram.com/chaimood.baku',
    facebookUrl: 'https://facebook.com/chaimood.baku',
    tiktokUrl: 'https://tiktok.com/@chaimood.baku'
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorText('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorText('Xahiş edirik mütləq olan ad, email və mesaj xanalarını doldurun.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Small simulated delay for real-world feeling
      await new Promise((resolve) => setTimeout(resolve, 800));
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setErrorText('Mesaj göndərilərkən xəta oldu, yenidən cəhd edin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-4">
        <span className="text-xs text-amber-500 font-sans tracking-widest font-bold uppercase block">
          ✦ ŞİRİN SÖHBƏTLƏR ALƏMİ
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-amber-100 font-bold tracking-tight">
          Bizimlə Əlaqə saxlayın
        </h2>
        <p className="font-sans text-xs md:text-sm text-stone-300 leading-relaxed">
          Sual, təklif və ya birbaşa şikayətləriniz üçün bizə yazmaqdan və ya zəng eləməkdən çəkinməyin. Baş üstə canla-başla dinləməyə hazırıq!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact info cards & Socials (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border border-amber-500/15 p-6 rounded-2xl space-y-6 shadow-xl">
            <h3 className="font-serif text-2xl font-bold text-amber-200">
              Əlaqə Məlumatlarımız
            </h3>

            <div className="space-y-4">
              {/* Address */}
              <div className="flex gap-4">
                <div className="p-2.5 h-fit rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-bold">Ünvan</span>
                  <p className="font-sans text-sm text-stone-200 leading-relaxed">{BRANDS.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="p-2.5 h-fit rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-bold">Telefon nömrəsi</span>
                  <p className="font-serif font-semibold text-base text-amber-300">{BRANDS.phone}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="p-2.5 h-fit rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-bold">İş Saatları</span>
                  <p className="font-sans text-sm text-stone-300">{BRANDS.hours}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="p-2.5 h-fit rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-bold">E-Poçt</span>
                  <p className="font-sans text-sm text-stone-300">{BRANDS.email}</p>
                </div>
              </div>
            </div>

            {/* Social Icons with brand gold hover */}
            <div className="pt-4 border-t border-amber-500/10 space-y-3">
              <span className="text-[10px] font-sans text-amber-500/80 uppercase tracking-wider block font-extrabold text-center lg:text-left">Sosial Şəbəkələrdə Biz</span>
              <div className="flex justify-center lg:justify-start gap-4">
                <a
                  href={BRANDS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-crimson-950 border border-amber-500/30 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-400 transition-all transform hover:scale-110"
                  title="Instagram"
                >
                  <span className="font-sans text-xs">📸</span>
                </a>
                <a
                  href={BRANDS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-crimson-950 border border-amber-500/30 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-400 transition-all transform hover:scale-110"
                  title="Facebook"
                >
                  <span className="font-sans text-xs">👥</span>
                </a>
                <a
                  href={BRANDS.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-crimson-950 border border-amber-500/30 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-400 transition-all transform hover:scale-110"
                  title="TikTok"
                >
                  <span className="font-sans text-xs">🎵</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Messaging Form (7 cols) */}
        <div className="lg:col-span-7 bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border border-amber-500/15 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="font-serif text-2xl font-bold text-amber-200">
            Bizə birbaşa yazın
          </h3>

          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleFormSubmit}
                className="space-y-5"
              >
                {errorText && (
                  <div className="bg-red-950/60 border border-red-500/20 text-amber-300 p-3 rounded-lg flex items-center gap-2 text-xs font-sans">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    <span>{errorText}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-semibold">Adınız, Soyadınız *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Məsələn, İlqar Əliyev"
                      className="w-full px-4 py-2 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-semibold">E-Poçt Ünvanınız *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Məsələn, ilqar@mail.ru"
                      className="w-full px-4 py-2 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-semibold">Mövzu</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Məsələn, Təşəkkür və ya Təklif"
                    className="w-full px-4 py-2 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-sans text-stone-400 uppercase tracking-wider block font-semibold">Mesajınız *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Bura qeyd eləyin..."
                    className="w-full px-4 py-3 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-serif font-bold tracking-widest text-xs uppercase shadow transition-all duration-300 pointer-events-auto cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    'Göndərilir...'
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> Mesajı Göndər
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-serif text-2xl font-bold text-amber-200">
                  Mesajınız qəbul edildi!
                </h4>
                <p className="font-sans text-xs md:text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
                  Çox təşəkkür edirik, başüvə dönüm. Yazdığınız məktub dərhal müdiriyyət tərəfindən araşdırılacaq və tezliklə cavab veriləcəkdir.
                </p>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="px-5 py-2 hover:bg-amber-500/10 border border-amber-500 text-amber-400 rounded-full text-xs font-serif transition-colors pointer-events-auto cursor-pointer"
                >
                  Yeni mesaj yaz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Embedded Google Maps in Binagadi rayonu, Ali Isazadeh street */}
      <div className="space-y-4">
        <h4 className="font-serif text-lg font-bold text-amber-200 text-center lg:text-left flex items-center gap-2">
          <Compass className="w-5 h-5 text-amber-500" /> Binəqədi Filialımızın Xəritəsi
        </h4>
        <div className="w-full h-80 rounded-2xl overflow-hidden border-2 border-amber-500/25 shadow-2xl relative">
          <iframe
            title="Google Maps ChaiMood Baku"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3034.428570390142!2d49.8242416!3d40.4883492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x403089d5a7d768ff%3A0xc6cb1c4961c0f089!2zQXphaGxyxLFxIE1ldHJvc3UsIEJha3UsIEF6ZXJiYWlqYW4!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            className="w-full h-full border-0 grayscale invert contrast-125 brightness-75"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
