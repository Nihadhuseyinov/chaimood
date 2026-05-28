import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Initialize Express app
async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parses
  app.use(express.json());

  // In-memory simple storage for local bookings for demo persistence
  let bookingsStore: any[] = [
    {
      id: 'rez-baku2026',
      guestName: 'Nihad Həmidov',
      phone: '+994 50 444 32 10',
      date: '2026-05-29',
      time: '19:00',
      guestsCount: 4,
      hall: 'vintage_room',
      customNotes: 'Pürrəngi kəklikotu çayı bol dəm olsun, nərd üçün yaxşı masa ayırın.',
      status: 'confirmed',
      createdAt: new Date()
    },
    {
      id: 'rez-shirvan',
      guestName: 'Lalə Məmmədova',
      phone: '+994 77 123 45 67',
      date: '2026-05-30',
      time: '20:30',
      guestsCount: 2,
      hall: 'vip_shamakhi',
      customNotes: 'VIP xidmət, sakit guşə.',
      status: 'pending',
      createdAt: new Date()
    },
    {
      id: 'rez-liman',
      guestName: 'Zaur Əliyev',
      phone: '+994 55 987 65 43',
      date: '2026-05-28',
      time: '18:00',
      guestsCount: 6,
      hall: 'open_terrace',
      customNotes: 'Açıq hava, kabab növləri sifariş verəcəyik.',
      status: 'confirmed',
      createdAt: new Date()
    }
  ];

  // In-memory Menu Store
  let menuStore: any[] = [
    // Şorbalar
    {
      id: 'm-soup1',
      name: 'Əsl Bakı Düşbərəsi',
      category: 'Şorbalar',
      price: 6.50,
      description: 'Xırda-xırda bükülmüş xəmir yarpaqları daxilində sirkə-sarımsaq və nanə quruşu ilə süzülən ətirli Bakı üslubu quzu əti düşbərəsi.',
      isPopular: true,
      tags: ['Milli', 'İsti', 'Quzu əti']
    },
    {
      id: 'm-soup2',
      name: 'Ənənəvi Mərci Şorbası',
      category: 'Şorbalar',
      price: 5.00,
      description: 'Yumşaq dəm mərci dənələri, süzmə sızma zeytun yağı, limon dilimi və xırtıldayan suxariləri ilə süfrəyə isti gələn şorba.',
      tags: ['Yüngül', 'Vegetarian']
    },
    {
      id: 'm-soup3',
      name: 'Abşeron Dovğası',
      category: 'Şorbalar',
      price: 4.00,
      description: 'Təbii qatıq, təzə dağ göyərtiləri (keşniş, şüyüd, nanə) və yumru düuü ilə hazırlanan əsl soyuq Abşeron dovğası.',
      tags: ['Soyuq', 'Göyərtili']
    },

    // Salatlar
    {
      id: 'm-salad1',
      name: 'Toyuqlu Sezar Salatçı',
      category: 'Salatlar',
      price: 14.50,
      description: 'Təzə kahı yarpaqları, qrildə bişmiş toyuq filesi, parmezan pendiri, xırtıldayan suxarilər və bizim ev üslublu xüsusi Sezar sousumuz.',
      isPopular: true,
      tags: ['Təzə', 'Salat', 'Toyuqlu']
    },
    {
      id: 'm-salad2',
      name: 'Ənənəvi Manqal Salatı',
      category: 'Salatlar',
      price: 6.00,
      description: 'Közdə bişmiş badımcan, qırmızı pomidor və şirin bibər, təbii kənd kərə yağı, sarımsaq və təzə reyhan yarpaqları ilə.',
      tags: ['Milli', 'Közdə', 'Sərin']
    },
    {
      id: 'm-salad3',
      name: 'Retro Çoban Salatı',
      category: 'Salatlar',
      price: 5.00,
      description: 'Doğranmış xiyar, təzə pomidor, göy soğan, keşniş və ağ pendir süzməsi ilə tam kənd dadı.',
      tags: ['Klasik', 'Yüngül']
    },

    // Qarnirlər
    {
      id: 'm-side1',
      name: 'Ev Sayağı Kartof Qızartması',
      category: 'Qarnirlər',
      price: 5.00,
      description: 'Kənd kərə yağı və quru kəklikotu ətri ilə tavada qızardılmış xırda qızılı kartof dilimləri.',
      tags: ['İsti', 'Kartof']
    },
    {
      id: 'm-side2',
      name: 'Xırtıldayan Kartof Fri',
      category: 'Qarnirlər',
      price: 4.50,
      description: 'Klassik xırtıldayan qızılı fri dilimləri, yanında Heinz ketçupu və mayonezlə.',
      tags: ['Uşaqlar üçün', 'Xırtıldayan']
    },

    // İsti Yeməklər
    {
      id: 'm-main1',
      name: 'İçərişəhər Sacüstü Quzu',
      category: 'İsti Yeməklər',
      price: 28.00,
      description: 'Köz üzərində böyük sacda bişən körpə quzu tikələri, badımcan, bibər, kartof, pomidor, soğan və kənd kərə yağı ilə dadlı kompozisiya.',
      isPopular: true,
      tags: ['Sacüstü', 'Quzu', 'Ziyafət']
    },
    {
      id: 'm-main2',
      name: 'Sacüstü Dadlı Toyuq',
      category: 'İsti Yeməklər',
      price: 22.00,
      description: 'Kənd toyuğu, sacda kərə yağında pomidor, badımcan, bibər və ləzzətli kartof dilimləri ilə birgə qovrulur.',
      tags: ['Sacüstü', 'Toyuq']
    },
    {
      id: 'm-main3',
      name: 'Yarpaq Xəngəli (Bakı üslubu)',
      category: 'İsti Yeməklər',
      price: 12.00,
      description: 'Evdə kəsilmiş incə xəmir ləçəkləri, üzərinə qovrulmuş qiymə quzu əti, qızılı soğan və sarımsaq qatığı ilə.',
      tags: ['Xəmir', 'Doyumlu']
    },

    // Pizza
    {
      id: 'm-pizza1',
      name: 'Pizza Marqarita',
      category: 'Pizza',
      price: 13.00,
      description: 'İtalyan klasikası və bizim xüsusi ev tomat sousu, bol Mozzarella pendiri, təzə reyhan və sızma zeytun yağı ilə daş sobadan isti-isti.',
      tags: ['Soba', 'Pendirli']
    },
    {
      id: 'm-pizza2',
      name: 'Pizza Pollo di Cedro',
      category: 'Pizza',
      price: 15.00,
      description: 'Ev tomat sousu, Mozzarella pendiri, qrildə dilimlənmiş toyuq, göbələk, mərkəzdə rəngli bibər və zeytun dilimi.',
      tags: ['Toyuqlu', 'Göbələkli']
    },

    // Kabab
    {
      id: 'm-kabab1',
      name: 'Quzu Tikə Kababı',
      category: 'Kabab',
      price: 12.00,
      description: 'Manqalda palıd kömüründə bişirilmiş körpə quzu tikələri, yanında süzmə sumaq və sirkəli soğan halqaları.',
      isPopular: true,
      tags: ['Kömürdə', 'Quzu meat']
    },
    {
      id: 'm-kabab2',
      name: 'Milli Lüle Kabab',
      category: 'Kabab',
      price: 11.00,
      description: 'Dana və quzu quyruqlu qiyməsindən hazırlanmış, şişdə süzülən ləzzətli lülə kabab lavaş bükümündə.',
      tags: ['Klassik', 'Kömürdə']
    },

    // Burger
    {
      id: 'm-burger1',
      name: 'Eksklüziv ChaiMood Burger',
      category: 'Burger',
      price: 11.00,
      description: 'Ev üslubu burger çörəyi, şirəli 200q mal əti kotleti, Cheddar pendiri, karamelizə soğan və bəy sousumuz, kartof fri ilə.',
      tags: ['Burger', 'Mal əti']
    },

    // İçkilər
    {
      id: 'm-drink1',
      name: 'Kəklikotulu Armudu Çay',
      category: 'İçkilər',
      price: 3.00,
      description: 'Armudu stəkanda süzülən ətirli kəklikotulu çay, yanında təbii qum şəkəri və limon ilə.',
      tags: ['Klasik', 'Kəklikotu']
    },
    {
      id: 'm-drink2',
      name: 'İncə Ev Limonadı (Feyxoa/Reyhan)',
      category: 'İçkilər',
      price: 6.00,
      description: 'Təzə meyvələrin və ətirli reyhanların soyuq qazlaşdırılmış bulaq suyu ilə xüsusi sintezindən yaranmış ev limonadı.',
      tags: ['Soyuq', 'Təbii']
    },

    // Şirniyyat
    {
      id: 'm-sweet1',
      name: 'Bakı Paxlavası (Retro resept)',
      category: 'Şirniyyat',
      price: 4.50,
      description: 'Səfəranlı Ballı yaxşı xəmir, bol qoz içliyi və üzərində fındıq ləpəsi olan, Bakı çayxanalarının sirri paxlava.',
      tags: ['Milli', 'Paxlava']
    },
    {
      id: 'm-sweet2',
      name: 'Naxışlı Şəkərbura',
      category: 'Şirniyyat',
      price: 4.00,
      description: 'Maqqaş naxışları ilə səliqəli bəzədilmiş, hil və badam içlikli milli şəkərbura.',
      tags: ['Milli', 'Badamlı']
    },

    // Qəlyan
    {
      id: 'm-hookah1',
      name: 'Çaşkada Klassik Qəlyan',
      category: 'Qəlyan',
      price: 12.00,
      description: 'Açıq killi çaşkada, Al Fakher və ya Adalya markalarının premium tütün növləri ilə hazırlanan əsl dumanlı qəlyan.',
      tags: ['Dumanlı', 'Klassik']
    },
    {
      id: 'm-hookah2',
      name: 'Premium Qreypfrut / Portaxal Qəlyan',
      category: 'Qəlyan',
      price: 20.00,
      description: 'Qələmin dadı uzun sürsün deyə sıxılmış meyvələrin üstündə hazırlanan unikal duman texnologiyası.',
      isPopular: true,
      tags: ['Premium', 'Meyvə başı']
    }
  ];

  // In-memory Gallery Store
  let galleryStore: any[] = [
    {
      id: 'g-1',
      title: 'İçərişəhər Çaygahı',
      category: 'Atmosfer',
      src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=85&w=800'
    },
    {
      id: 'g-2',
      title: 'Bəy Otağımızın Milli Xalçaları',
      category: 'İnteryer',
      src: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=85&w=800'
    },
    {
      id: 'g-3',
      title: 'Xırtıldayan Sac Quzu Təamı',
      category: 'Yeməklər',
      src: 'https://images.unsplash.com/photo-1603569283847-be15df770cdf?auto=format&fit=crop&q=85&w=800'
    },
    {
      id: 'g-4',
      title: 'Daş Soba Pizza Hazırlığı',
      category: 'Yeməklər',
      src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=85&w=800'
    },
    {
      id: 'g-5',
      title: 'Teras Guşəsinin Milli İşıqları',
      category: 'İnteryer',
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=800'
    },
    {
      id: 'g-6',
      title: 'Naxışlı Armudu Stəkanda Dəm çay',
      category: 'Atmosfer',
      src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=85&w=800'
    }
  ];

  // API 1: Healthcheck
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', time: new Date() });
  });

  // ========== BOOKINGS API ==========
  
  // Submit reservation
  app.post('/api/bookings', (req: Request, res: Response) => {
    try {
      const { guestName, phone, date, time, guestsCount, hall, customNotes } = req.body;
      if (!guestName || !phone || !date || !time || !guestsCount || !hall) {
        res.status(400).json({ error: 'Bütün mütləq xanaları doldurun, qadası.' });
        return;
      }
      const newBooking = {
        id: `rez-${Math.random().toString(36).substr(2, 7)}`,
        guestName,
        phone,
        date,
        time,
        guestsCount: Number(guestsCount),
        hall,
        customNotes,
        status: 'pending', // Pending initially so admin can confirm
        createdAt: new Date()
      };
      bookingsStore.push(newBooking);
      res.status(201).json({ success: true, booking: newBooking });
    } catch (err: any) {
      res.status(500).json({ error: 'Rezervasiya qeydə alınarkən xəta baş verdi.' });
    }
  });

  // Get bookings
  app.get('/api/bookings', (req: Request, res: Response) => {
    res.json({ bookings: bookingsStore });
  });

  // Update booking status
  app.put('/api/bookings/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const booking = bookingsStore.find(b => b.id === id);
      if (booking) {
        booking.status = status || booking.status;
        res.json({ success: true, booking });
      } else {
        res.status(404).json({ error: 'Rezerv tapılmadı.' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Yenilənmə zamanı xəta oldu.' });
    }
  });

  // Delete booking
  app.delete('/api/bookings/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const index = bookingsStore.findIndex(b => b.id === id);
      if (index !== -1) {
        bookingsStore.splice(index, 1);
        res.json({ success: true, message: 'Rezerv uğurla ləğv edildi.' });
      } else {
        res.status(404).json({ error: 'Rezerv tapılmadı.' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Silinmə zamanı xəta.' });
    }
  });

  // ========== MENYU CRUD API ==========

  // Read Menu
  app.get('/api/menu', (req: Request, res: Response) => {
    res.json({ menu: menuStore });
  });

  // Create Menu Item
  app.post('/api/menu', (req: Request, res: Response) => {
    try {
      const { name, category, price, description, isPopular, tags } = req.body;
      if (!name || !category || price === undefined) {
        res.status(400).json({ error: 'Növü, adı və qiyməti mütləq daxil edilməlidir.' });
        return;
      }
      const newItem = {
        id: `m-custom-${Math.random().toString(36).substr(2, 7)}`,
        name,
        category,
        price: Number(price),
        description: description || '',
        isPopular: !!isPopular,
        tags: Array.isArray(tags) ? tags : (tags ? String(tags).split(',').map(t => t.trim()) : [])
      };
      menuStore.unshift(newItem);
      res.status(201).json({ success: true, item: newItem });
    } catch (err) {
      res.status(500).json({ error: 'Menyu əlavə edilərkən xəta yarandı.' });
    }
  });

  // Update Menu Item
  app.put('/api/menu/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, category, price, description, isPopular, tags } = req.body;
      const item = menuStore.find(m => m.id === id);
      if (item) {
        item.name = name !== undefined ? name : item.name;
        item.category = category !== undefined ? category : item.category;
        item.price = price !== undefined ? Number(price) : item.price;
        item.description = description !== undefined ? description : item.description;
        item.isPopular = isPopular !== undefined ? !!isPopular : item.isPopular;
        item.tags = Array.isArray(tags) ? tags : item.tags;
        res.json({ success: true, item });
      } else {
        res.status(404).json({ error: 'Təam tapılmadı.' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Menyu yeniləmədə sistemsel xəta.' });
    }
  });

  // Delete Menu Item
  app.delete('/api/menu/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const index = menuStore.findIndex(m => m.id === id);
      if (index !== -1) {
        menuStore.splice(index, 1);
        res.json({ success: true, message: 'Təam menyudan çıxarıldı.' });
      } else {
        res.status(404).json({ error: 'Təam tapılmadı.' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Silinmə xətası.' });
    }
  });


  // ========== GALLERY CRUD API ==========

  app.get('/api/gallery', (req: Request, res: Response) => {
    res.json({ gallery: galleryStore });
  });

  app.post('/api/gallery', (req: Request, res: Response) => {
    try {
      const { title, category, src } = req.body;
      if (!title || !category || !src) {
        res.status(400).json({ error: 'Başlıq, kateqoriya və şəkil linki mütləqdir.' });
        return;
      }
      const newPhoto = {
        id: `g-${Math.random().toString(36).substr(2, 7)}`,
        title,
        category,
        src
      };
      galleryStore.unshift(newPhoto);
      res.status(201).json({ success: true, photo: newPhoto });
    } catch (err) {
      res.status(500).json({ error: 'Qalereya şəkli əlavə edilərkən xəta.' });
    }
  });

  app.delete('/api/gallery/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const index = galleryStore.findIndex(g => g.id === id);
      if (index !== -1) {
        galleryStore.splice(index, 1);
        res.json({ success: true, message: 'Şəkil qalereyadan silindi.' });
      } else {
        res.status(404).json({ error: 'Şəkil tapılmadı.' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Şəkil silinərkən xəta oldu.' });
    }
  });


  // ========== AI ORACLE API ==========
  app.post('/api/oracle', async (req: Request, res: Response) => {
    const { message } = req.body;
    if (!message) {
      res.status(400).json({ error: 'Mesaj daxil edilməyib.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Safety fallback when GEMINI_API_KEY is missing or generic placeholder
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      console.warn("GEMINI_API_KEY is not configured in the workspace code context. Supplying friendly Baku virtual fallback!");
      
      const promptLower = message.toLowerCase();
      let responseText = "Bax qadası, çayxanadayam pürrəngimi içirəm, internet bir az zəifdir. ";
      
      if (promptLower.includes('çay') || promptLower.includes('cay') || promptLower.includes('çaya')) {
        responseText += "Sənə əsl gümüş çaydanda dadı damaqda qalan kəklikotulu çay süzüm. Yanında da ev gilas mürəbbəmiz, can dərmanıdı! Hansı otağa gəlirsən sən?";
      } else if (promptLower.includes('nərd') || promptLower.includes('nerd') || promptLower.includes('oyun')) {
        responseText += "Nərdtaxtamız qoz ağacından, xüsusi usta oymasıdır. Zərləri atanda şeş-qoşa deyərsən bəxtin açılsın! Gəl bir dənə əl oynayaq, uduzan dəm çaygahı qonaq eləsin!";
      } else if (promptLower.includes('qəlyan') || promptLower.includes('qelyan')) {
        responseText += "Əsl çaşkada təzə premium qəlyanımız var, dumanı baş dolandırır! Günorta setində şokoladla dadı lap möhtəşəm olur, sənə qurban.";
      } else if (promptLower.includes('rezerv') || promptLower.includes('masa') || promptLower.includes('yer')) {
        responseText += "Yerimiz çoxdu qadası, bəri başdan saytımızın Rezervasiya bölməsindən bir dənə masa rezerv elə. Sənin üçün 'Köhnə Bakı' otağında və ya fərəhli Terasda xüsusi masa ayıraram!";
      } else {
        responseText += "Ay canım gözüm sənə qurban, başüvə dönüm! Səni ChaiMood-da görməyə həmişə şadam. Pürrəngi kəklikotulu çayımız, ləzzətli milli dövğamız, düşbərəmiz səni gözləyir. Nə sualın var qonşuna de gəlsin!";
      }

      res.json({
        text: responseText,
        isFallback: true,
        note: "Virtual Baku dialect fallback mode. Add GEMINI_API_KEY in Secrets for real AI chat."
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = 
        "Sən Bakı quşbazı, İçərişəhərdə ömrünü çayxanaya həsr etmiş köhnə Çayçı Əmisən, adın 'Bakılı Əmi'-dir. " +
        "Sən yalnız Bakı ləhcəsində (Baku local dialect, e.g., 'əla qadası', 'qaqaş', 'başüvə dönüm', 'ay canım sənə qurban', 'bir dənə pürrəngi süzüm', 'nərd zərini şeş-qoşa vurasan', 'canüvə qurban', 'ala necəsən?', 'qadası', 'narahat olma qaqaş') danışırsan. " +
        "Özünü çox mehriban, müdrik, hər şeyi görən, köhnə Bakını qarış-qarış bilən, İçərişəhər xatirələri olan, xalq musiqilərini sevən bir insan kimi apar. " +
        "İstifadəçi sənə nəsə soruşanda və ya salam verəndə, onu mehribanlıqla qarşıla, Baku adət-ənənələrindən bəhs elə (çayın armududa içilməsi, mürəbbələr, nərd oyununun fəndləri, qəlyanın közü). " +
        "Həmişə qısa, şirin, mənalı, ləhcə və yumorla zəngin cavablar ver. Maximum 3-4 cümlə yetərlidir. Əgər ChaiMood menu, rezervasiya haqqında soruşsalar, de ki 'bax qadası menyudan seç ya da mütləq saytdakı rezerv bölməsindən yerini saxla'.";

      let conversationalPrompt = `Faydalı məlumat üçün qonağın mesajı: "${message}"\n\nZəhmət olmasa ləhcədə cavab ver.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: conversationalPrompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.9,
          maxOutputTokens: 600
        }
      });

      const replyText = response.text || "Pürrəngi dəm alana qədər bir az gözlə qaqaş, bu dəqiqə sualına cavab tapıram!";
      res.json({ text: replyText });
    } catch (apiErr: any) {
      console.error("Gemini API request failed:", apiErr);
      res.json({
        text: "Ay başüvə dönüm, dəm çaydanı daşdı, beynim bir az qarışdı! Amma sən çayını soyutma gəl sənə əla süfrə açaq!",
        error: apiErr.message || "API error"
      });
    }
  });

  // Serve static application in development / production with Vite Middleware integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ChaiMood Baku running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Server failed to start:', error);
});
