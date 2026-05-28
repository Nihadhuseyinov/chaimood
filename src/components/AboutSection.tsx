import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Eye, Award, Users, Camera, Coffee, Flame } from 'lucide-react';

export default function AboutSection() {
  const teamMembers = [
    {
      name: 'Rövşən Usta',
      role: 'Baş Çayçıbaşı (Tea Master)',
      desc: '30 illik təcrübəsi ilə kəklikotu, heyva və xüsusi giləmeyvə dəmləmələrinin əsl ustadıdır.',
      avatar: '👴'
    },
    {
      name: 'Elnur Xan',
      role: 'Baş Aşpaz (Executive Chef)',
      desc: 'Köhnə Bakı kulinariyasını ləziz qutablar, sacüstü quzu və milli yarpaq xəngəli ilə canlandırır.',
      avatar: '👨‍🍳'
    },
    {
      name: 'Tofiq Əmi',
      role: 'Milli Nərd & Oyun Ağsaqqalı',
      desc: 'Qonaqlara nərd oyununun gizli fəndlərini, şeş-qoşa zərbələrini və tarixi hekayələrini öyrədir.',
      avatar: '🧔'
    }
  ];

  const interiorPoints = [
    {
      title: 'Xalçalı Divarlar',
      desc: 'Qarabağ, Şirvan və Təbriz məktəblərinə məxsus qədimi ilmə naxışlı əl işi xalçalar.'
    },
    {
      title: 'Antik Radiolar və Musiqi Ocağı',
      desc: 'Ötən əsrin 60-cı illərindən qalan vallar, tar, saz və kamança sədaları bəstələyən Retro guşə.'
    },
    {
      title: 'Köz Tüstüsü və Mis Çaydanlar',
      desc: 'Mis qazanlarda, təbii meşə odununda dəm alan bənzərsiz pürrəngi çay ritualları.'
    },
    {
      title: 'Nərd & Domino Sədaları',
      desc: 'Dost qucaqlaşmaları ilə nərdtaxtaların, sümüklü dominoların ahəngdar naxışları.'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Narrative Section and Frame Video Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs text-amber-500 font-sans tracking-widest font-bold uppercase block">
            ⚜ KÖHNƏ BAKININ SEHRİ
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-200 leading-none">
            ChaiMood-un Kökləri və Fəlsəfəsi
          </h2>
          <div className="font-sans text-stone-300 text-sm md:text-base space-y-4 leading-relaxed">
            <p>
              ChaiMood, İçərişəhərin qədim qala divarlarından Binəqədi məhəllələrinə uzanan, əsl Bakı çayxana mədəniyyətini yaşatmaq üçün qurulmuş premium bir məkandır. Bizim üçün çay sadəcə bir içki deyil – o, qədim söhbətlərin, səmimi dostluqların və doğma qucaqlaşmaların açarıdır.
            </p>
            <p className="border-l-2 border-amber-500/50 pl-4 py-2 italic font-serif text-amber-300 bg-amber-500/5 rounded-r-lg">
              "Köz üzərində, gümüş və ya mis çaydanlarda kəklikotu ilə dəmlənmiş bir armudu stəkan çay, insana köhnə Bakının hər dar küçəsini yenidən gəzdirir..."
            </p>
            <p>
              Biz burada milli mətbəximizin qiymətli yeməklərini (sacüstü quzu, ətirli düşbərə və qutablar) daş sobadan çıxan isti pizzalar və müasir xidmət ilə birləşdirmişik. Buraya daxil olan hər kəs qonağımız deyil, bizim doğma həyat dərnəyimizin üzvüdür.
            </p>
          </div>
        </div>

        {/* Custom video-loop and image frame representing [ŞƏKİL 3], [ŞƏKİL 4], [ŞƏKİL 5] and [VIDEO 2] */}
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-amber-500/30 relative">
            {/* AUTOPLAY MUTED LOOP VIDEO as requested for About us */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover filter brightness-75 contrast-110"
            >
              <source src="/src/assets/video/chaimood_bg.mp4" type="video/mp4" />
              Yüklənir...
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 text-xs font-serif text-amber-300 flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-lg border border-amber-500/20">
              <Camera className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Atmosfer və Xidmət Sədaları [Retro Loop]
            </div>
          </div>

          {/* Mini Collage Grid for local aesthetics showing the historic concept */}
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square bg-gradient-to-br from-amber-950/80 to-red-950/80 rounded-xl border border-amber-500/20 overflow-hidden relative group">
              <img
                src="/src/assets/images/baku_tea_hero_1779903374066.png"
                alt="ChaiMood Armudu Tea"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-2 left-2 text-[10px] font-serif text-amber-100 uppercase">Əla Çaygah</div>
            </div>

            <div className="bg-gradient-to-br from-crimson-900 to-crimson-950/60 p-4 rounded-xl border border-amber-500/15 flex flex-col justify-center text-center space-y-1">
              <span className="text-xl">🍵</span>
              <h5 className="font-serif font-bold text-amber-300 text-xs uppercase tracking-wide">Pürrəngi Vibe</h5>
              <p className="font-sans text-[9px] text-stone-300">Təbii Lənkəran və Şamaxı yığımları</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interior Features List */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-sans font-bold uppercase tracking-widest">
            BİZİM DİZAYN
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-amber-200">Restoranın Daxili İnteryeri</h3>
          <p className="font-sans text-xs md:text-sm text-stone-400">Hər guşəmizi özəl Baku ab-havasını yaratmaq üçün əllə bəzəmişik.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interiorPoints.map((pt, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-crimson-900/40 to-crimson-950/80 border border-amber-500/10 hover:border-amber-500/25 p-5 rounded-xl space-y-2 group transition-all"
            >
              <h4 className="font-serif font-bold text-amber-300 group-hover:text-amber-400 text-base flex items-center gap-2">
                <span className="text-amber-500 text-sm">✦</span> {pt.title}
              </h4>
              <p className="font-sans text-xs text-stone-300 leading-relaxed">
                {pt.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Cards Section */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-sans font-bold uppercase tracking-widest">
            AİLƏMİZ
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-amber-200">Bizim Peşəkar Komanda</h3>
          <p className="font-sans text-xs md:text-sm text-stone-400">Sizi sevgi və milli mehribanlıqla qarşılayaraq süfrənizi şirin edənlər.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-crimson-900/60 to-crimson-950/90 border-2 border-amber-500/15 p-5 rounded-2xl text-center space-y-3 shadow hover:border-amber-500/45 transition-colors group relative overflow-hidden"
            >
              <div className="w-16 h-16 rounded-full bg-amber-500/15 border-2 border-amber-500/30 flex items-center justify-center text-3xl mx-auto shadow-md group-hover:scale-110 transition-transform">
                {member.avatar}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-serif font-bold text-amber-200 text-lg">{member.name}</h4>
                <div className="font-sans text-[10px] text-amber-500 uppercase tracking-widest font-semibold">{member.role}</div>
              </div>
              <p className="font-sans text-xs text-stone-300 leading-relaxed">
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
