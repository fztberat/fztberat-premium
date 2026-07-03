"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Activity,
  Flame,
  HeartPulse,
  Footprints,
  Brain,
  Hand,
  ArrowRight,
  Phone,
  Mail,
  Send,
  Menu,
  Loader2,
  X,
  Crosshair,
  Bot,
  RotateCcw,
  Stethoscope,
  MessageSquare,
  MapPin,
} from "lucide-react";
import { useState, useRef } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import emailjs from "@emailjs/browser";

interface ServiceType {
  title: string;
  icon: ReactNode;
  desc: string;
  details: string;
  process: string[];
}

interface BodyNode {
  id: string;
  name: string;
  cx: number;
  cy: number;
  serviceTitle: string;
  desc: string;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [hoveredNode, setHoveredNode] = useState<BodyNode | null>(null);
  
  // Triyaj (Akıllı Asistan) Stateleri
  const [isTriageOpen, setIsTriageOpen] = useState(false);
  const [triageStep, setTriageStep] = useState(1);
  const [triageData, setTriageData] = useState({ region: "", painType: "", duration: "" });
  
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    emailjs.sendForm(
      'service_solz02c', 
      'template_zoo2hfk', 
      form.current!, 
      'z47pYdc5-iN83_N8E'
    )
    .then(() => {
        setSubmitStatus("success");
        setIsSubmitting(false);
        form.current?.reset(); 
        setTimeout(() => setSubmitStatus("idle"), 5000);
    }, (error) => {
        console.log(error.text);
        setSubmitStatus("error");
        setIsSubmitting(false);
    });
  };

  const services: ServiceType[] = [
    { 
      title: "Diz ve Menisküs Rehabilitasyonu", 
      icon: <Activity size={32} />, 
      desc: "Diz eklemi problemlerinde ameliyatlı veya ameliyatsız kalıcı iyileşme protokolleri.",
      details: "Diz ağrıları, bağ yaralanmaları ve menisküs yırtıkları günlük yaşam kalitesini doğrudan etkiler. Fonksiyonel anatomiye uygun egzersiz reçetesiyle kıkırdak ve eklem içi yapıları koruyarak hareket açıklığını tam kapasiteye çıkarıyoruz.",
      process: ["Biyomekanik değerlendirme", "Ödem ve akut ağrı kontrolü", "Spesifik kuvvetlendirme", "Sahaya/Günlük yaşama dönüş testleri"]
    },
    { 
      title: "Sporcu Sakatlıkları", 
      icon: <Flame size={32} />, 
      desc: "Sahaya en hızlı ve güvenli şekilde dönmenizi sağlayan spora özgü rehabilitasyon.",
      details: "Amatör veya profesyonel sporcularda yaralanma sonrası doku iyileşme sürelerine sadık kalarak, performans kayıplarını minimuma indiriyoruz. Hedefimiz sadece iyileştirmek değil, tekrar sakatlanma riskini ortadan kaldırmak.",
      process: ["Branşa özgü analiz", "Erken dönem mobilizasyon", "Nöromusküler kontrol çalışmaları", "Patlayıcı güç ve reaksiyon egzersizleri"]
    },
    { 
      title: "Ameliyat Sonrası Rehabilitasyon", 
      icon: <HeartPulse size={32} />, 
      desc: "Ortopedik cerrahiler sonrası hareket açıklığını ve kas gücünü geri kazanma.",
      details: "Protez, kırık onarımı veya tendon transferi gibi cerrahi müdahaleler sonrası başarının %50'si operasyonsa, diğer %50'si doğru fizyoterapidir. Cerrahınızın protokolüne uygun, güvenli ve kademeli bir iyileşme süreci planlıyoruz.",
      process: ["Doku iyileşme takibi", "Yara yeri ve skar doku yönetimi", "Eklem limitasyonlarını aşma", "Tam bağımsızlık kazanımı"]
    },
    { 
      title: "Ayak-Bilek Yaralanmaları", 
      icon: <Footprints size={32} />, 
      desc: "Burkulma, kırık ve bağ yırtıkları sonrası biyomekanik düzeltme ve tedavi.",
      details: "Vücudun tüm yükünü taşıyan ayak bileğinde oluşan burkulmalar, doğru tedavi edilmezse kronik instabiliteye (sürekli burkulma hissine) yol açar. Propriosepsiyon ağırlıklı çalışmalarla bileğinizi eski gücüne kavuşturuyoruz.",
      process: ["Basma biyomekaniği analizi", "Manuel eklem mobilizasyonları", "Denge ve koordinasyon gelişimi", "Dinamik stabilizasyon"]
    },
    { 
      title: "Nörolojik Rehabilitasyon", 
      icon: <Brain size={32} />, 
      desc: "Sinir sistemi rahatsızlıklarında bağımsızlığı artırmaya yönelik özel egzersizler.",
      details: "Sinir sistemi hasarlarında, beynin nöroplastisite (yeniden öğrenme) yeteneğini kullanarak kaybedilen fonksiyonları yeniden canlandırmayı hedefleriz. Kişiye özel, tekrara ve doğru paterne dayalı bir yaklaşım uyguluyoruz.",
      process: ["Fonksiyonel kapasite ölçümü", "Spastisite ve tonus yönetimi", "Yürüme ve denge eğitimi", "Günlük yaşam aktivitelerine adaptasyon"]
    },
    { 
      title: "Manuel Terapi", 
      icon: <Hand size={32} />, 
      desc: "Eklemlerdeki ve kaslardaki kısıtlılıkları ellerle uygulanan özel tekniklerle açma.",
      details: "Omurga veya ekstremite eklemlerinde oluşan mekanik kilitlenmeleri, kas spazmlarını ve fasyal yapışıklıkları özel el teknikleriyle gideriyoruz. Ağrısız hareket için eklemlere doğru kayma ve yuvarlanma hareketlerini yeniden öğretiyoruz.",
      process: ["Postür analizi ve palpasyon", "Spesifik eklem manipülasyonu", "Yumuşak doku ve tetik nokta gevşetme", "Düzeltici egzersiz ile kalıcılık sağlama"]
    },
  ];

  // SVG KOORDİNAT SİSTEMİ
  const bodyNodes: BodyNode[] = [
    { id: 'boyun', name: 'Boyun ve Servikal', cx: 100, cy: 50, serviceTitle: 'Manuel Terapi', desc: 'Boyun fıtığı, duruş bozuklukları, kas spazmları ve gerilim tipi ağrılar.' },
    { id: 'omuz-sag', name: 'Sağ Omuz', cx: 145, cy: 80, serviceTitle: 'Sporcu Sakatlıkları', desc: 'Rotator manşet yırtıkları, impingement (sıkışma) ve omuz çıkıkları.' },
    { id: 'omuz-sol', name: 'Sol Omuz', cx: 55, cy: 80, serviceTitle: 'Sporcu Sakatlıkları', desc: 'Rotator manşet yırtıkları, impingement (sıkışma) ve omuz çıkıkları.' },
    { id: 'sirt', name: 'Sırt ve Torakal', cx: 100, cy: 110, serviceTitle: 'Manuel Terapi', desc: 'Kronik sırt ağrıları, fibromiyalji ve fasyal gerginlikler.' },
    { id: 'bel', name: 'Bel ve Lomber', cx: 100, cy: 160, serviceTitle: 'Nörolojik Rehabilitasyon', desc: 'Bel fıtığı, siyatik ağrıları ve omurga kanalı daralması.' },
    { id: 'kalca-sag', name: 'Sağ Kalça', cx: 125, cy: 205, serviceTitle: 'Ameliyat Sonrası Rehabilitasyon', desc: 'Kalça protezi sonrası güçlendirme ve impingement sendromu.' },
    { id: 'kalca-sol', name: 'Sol Kalça', cx: 75, cy: 205, serviceTitle: 'Ameliyat Sonrası Rehabilitasyon', desc: 'Kalça protezi sonrası güçlendirme ve impingement sendromu.' },
    { id: 'diz-sag', name: 'Sağ Diz', cx: 132, cy: 290, serviceTitle: 'Diz ve Menisküs Rehabilitasyonu', desc: 'Menisküs yırtıkları, ön çapraz bağ (ÖÇB) onarımı ve kıkırdak hasarları.' },
    { id: 'diz-sol', name: 'Sol Diz', cx: 68, cy: 290, serviceTitle: 'Diz ve Menisküs Rehabilitasyonu', desc: 'Menisküs yırtıkları, ön çapraz bağ (ÖÇB) onarımı ve kıkırdak hasarları.' },
    { id: 'ayak-sag', name: 'Sağ Ayak Bileği', cx: 135, cy: 375, serviceTitle: 'Ayak-Bilek Yaralanmaları', desc: 'Kronik burkulmalar, instabilite ve aşil tendinitleri.' },
    { id: 'ayak-sol', name: 'Sol Ayak Bileği', cx: 65, cy: 375, serviceTitle: 'Ayak-Bilek Yaralanmaları', desc: 'Kronik burkulmalar, instabilite ve aşil tendinitleri.' },
  ];

  const blogPosts = [
    { slug: "on-capraz-bag-ameliyati-sonrasi", title: "Ön Çapraz Bağ Ameliyatı Sonrası Sahaya Ne Zaman Dönülür?", category: "Sporcu Rehabilitasyonu", desc: "Ameliyat sonrası rehabilitasyon sürecinin aşamaları ve spora güvenli dönüş için yapılması gerekenler.", readTime: "4 dk okuma", image: "/blog-1.jpg" },
    { slug: "meniskus-yirtigi-yurumek-zararli-mi", title: "Menisküs Yırtığında Yürümek Zararlı Mı? Doğru Bilinen Yanlışlar", category: "Ortopedik Rehabilitasyon", desc: "Menisküs yırtığı teşhisi konduktan sonra günlük yaşantıda dikkat edilmesi gereken hareketler.", readTime: "3 dk okuma", image: "/blog-2.jpg" },
    { slug: "bel-fitigi-tehlikeli-hareketler", title: "Bel Fıtığında Kaçınılması Gereken 5 Tehlikeli Hareket", category: "Omurga Sağlığı", desc: "Bel ağrılarını tetikleyen günlük alışkanlıklar ve omurgayı koruyan ergonomik tavsiyeler.", readTime: "5 dk okuma", image: "/blog-3.jpg" }
  ];

  // Asistan Fonksiyonları
  const handleTriageSelect = (key: string, value: string) => {
    setTriageData(prev => ({ ...prev, [key]: value }));
    setTriageStep(prev => prev + 1);
  };

  const resetTriage = () => {
    setTriageStep(1);
    setTriageData({ region: "", painType: "", duration: "" });
  };

  const getWhatsAppTriageLink = () => {
    const text = `Merhaba Berat Bey, sitenizdeki Akıllı Asistan üzerinden ön değerlendirme yaptım.\n\n📍 *Şikayet Bölgesi:* ${triageData.region}\n⚡ *Ağrı Karakteri:* ${triageData.painType}\n⏱️ *Süresi:* ${triageData.duration}\n\nRandevu ve tedavi süreci hakkında bilgi almak istiyorum.`;
    return `https://wa.me/905413945287?text=${encodeURIComponent(text)}`;
  };

  return (
    <main className="min-h-screen bg-brand-navy flex flex-col relative font-sans overflow-x-hidden text-brand-white">
      
      {/* 0. NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-brand-navy/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-24 h-20 flex items-center justify-between">
          
          <Link href="/" className="flex-shrink-0 flex items-center mr-auto">
            <Image 
              src="/logo.png" 
              alt="Fzt Berat Logo" 
              width={180} 
              height={50} 
              className="w-auto h-8 md:h-12 object-contain object-left" 
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#hakkimda" className="text-brand-gray hover:text-brand-turquoise transition-colors">Hakkımda</a>
            <a href="#vucut-haritasi" className="text-brand-gray hover:text-brand-turquoise transition-colors flex items-center gap-1"><Crosshair size={16}/>Ağrı Haritası</a>
            <a href="#hizmetler" className="text-brand-gray hover:text-brand-turquoise transition-colors">Uzmanlık Alanları</a>
            <a href="#blog" className="text-brand-gray hover:text-brand-turquoise transition-colors">Sağlık Rehberi</a>
            <a href="#iletisim" className="bg-brand-turquoise/10 text-brand-turquoise px-5 py-2 rounded-full hover:bg-brand-turquoise hover:text-brand-navy transition-all">Randevu Al</a>
          </nav>
          
          <button className="md:hidden text-brand-white ml-4 flex-shrink-0" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu size={28} />
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-[#080d1e] border-b border-gray-800 absolute top-20 w-full p-6 flex flex-col gap-4 shadow-xl">
            <a href="#hakkimda" onClick={() => setIsMenuOpen(false)} className="text-brand-gray hover:text-brand-turquoise transition-colors">Hakkımda</a>
            <a href="#vucut-haritasi" onClick={() => setIsMenuOpen(false)} className="text-brand-turquoise font-medium flex items-center gap-2"><Crosshair size={18}/>Ağrı Haritası</a>
            <a href="#hizmetler" onClick={() => setIsMenuOpen(false)} className="text-brand-gray hover:text-brand-turquoise transition-colors">Uzmanlık Alanları</a>
            <a href="#blog" onClick={() => setIsMenuOpen(false)} className="text-brand-gray hover:text-brand-turquoise transition-colors">Sağlık Rehberi</a>
            <a href="#iletisim" onClick={() => setIsMenuOpen(false)} className="text-brand-turquoise font-bold">Randevu Al</a>
          </div>
        )}
      </header>

      {/* 1. HERO BÖLÜMÜ */}
      <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden px-6 lg:px-24 pt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-12 z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex-1 text-center lg:text-left mt-10 lg:mt-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-white leading-tight">
              Hareketini Güçlendir. <br />
              Ağrını Kontrol Et. <br />
              <span className="text-brand-turquoise">Sağlığına Kavuş.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-gray max-w-2xl mx-auto lg:mx-0">
              Ortopedik rehabilitasyon, manuel terapi ve kişiye özel egzersiz yaklaşımlarıyla ağrısız ve özgür bir hayata adım atın. Bütüncül bir değerlendirme ile kalıcı çözümler sunuyoruz.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#iletisim" className="flex items-center gap-2 bg-brand-turquoise text-brand-navy font-bold px-8 py-4 rounded-full hover:bg-opacity-90 transition-all w-full sm:w-auto justify-center shadow-[0_0_15px_rgba(91,192,190,0.4)]">
                <Calendar size={20} />
                Randevu Al
              </a>
              <button onClick={() => setIsTriageOpen(true)} className="flex items-center justify-center gap-2 border-2 border-brand-turquoise text-brand-turquoise font-bold px-8 py-4 rounded-full hover:bg-brand-turquoise hover:text-brand-navy transition-all w-full sm:w-auto justify-center group">
                <Bot size={20} className="group-hover:animate-pulse" />
                Akıllı Ön Değerlendirme
              </button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex-1 w-full max-w-md lg:max-w-full relative flex justify-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-turquoise opacity-20 blur-[100px] rounded-full"></div>
            <div className="relative z-10 w-full aspect-[4/5] bg-gray-800/50 rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl flex items-center justify-center backdrop-blur-sm">
               <Image src="/profill.png" alt="Fizyoterapist" fill className="object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HAKKIMDA BÖLÜMÜ */}
      <section id="hakkimda" className="relative w-full py-24 px-6 lg:px-24 bg-[#080d1e] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="flex flex-col lg:flex-row gap-12 bg-brand-navy border border-gray-800 rounded-[2rem] p-8 lg:p-12 shadow-2xl">
            <div className="w-full lg:w-1/3 aspect-square bg-gray-800/50 rounded-2xl border border-gray-700/50 flex items-center justify-center relative overflow-hidden">
               <Image src="/profill.png" alt="Berat Karaca" fill className="object-cover object-top" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <div className="w-full lg:w-2/3 flex flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-white mb-2">
                Fizyoterapist <span className="text-brand-turquoise">Berat Karaca</span>
              </h2>
              <div className="w-20 h-1 bg-brand-turquoise rounded-full mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[ "Spor yaralanmaları", "Ortopedik rehabilitasyon", "Manuel terapi", "Egzersiz reçetelendirme", "Ameliyat sonrası rehabilitasyon" ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-brand-gray">
                    <CheckCircle2 className="text-brand-turquoise flex-shrink-0" size={20} />
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
              <blockquote className="border-l-4 border-brand-turquoise pl-6 py-2 mt-4">
                <p className="text-xl lg:text-2xl font-light text-brand-white italic leading-relaxed">
                  "Hastalarımı yalnızca ağrı bölgesi üzerinden değil, <span className="font-semibold text-brand-turquoise">tüm hareket sistemi</span> üzerinden değerlendiriyorum."
                </p>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ULTRA BİYOMEKANİK AĞRI HARİTASI (SABİT RENK KODLARIYLA ASLA BOZULMAZ) */}
      <section id="vucut-haritasi" className="relative w-full py-24 px-6 lg:px-24 bg-brand-navy scroll-mt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-turquoise opacity-5 blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#080d1e] opacity-80 blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-white mb-4">Anatomik <span className="text-brand-turquoise">Vücut Analizi</span></h2>
            <p className="text-brand-gray max-w-2xl mx-auto text-lg">Biyomekanik silüet üzerinden şikayetçi olduğunuz bölgeyi işaretleyerek, uyguladığımız özel protokolleri keşfedin.</p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 bg-[#080d1e]/80 backdrop-blur-xl border border-gray-800/80 rounded-[2rem] p-8 lg:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            
            {/* HUD Grid Arka Plan */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#5bc0be 1px, transparent 1px), linear-gradient(90deg, #5bc0be 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            {/* SAF SVG SİLÜET ALANI */}
            <div className="w-full lg:w-1/2 flex justify-center items-center relative py-10">
               
               <svg viewBox="0 0 200 400" className="w-[250px] md:w-[300px] h-[500px] md:h-[600px]" style={{ filter: "drop-shadow(0 0 10px rgba(91,192,190,0.3))" }}>
                 <defs>
                   <linearGradient id="scannerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                     <stop offset="0%" stopColor="transparent" />
                     <stop offset="50%" stopColor="#5bc0be" />
                     <stop offset="100%" stopColor="transparent" />
                   </linearGradient>
                 </defs>

                 <g>
                   {/* DIŞ ANATOMİK KONTUR (DOĞRUDAN HEX KODU: #5bc0be) */}
                   <path 
                     d="
                       M 100,20
                       C 115,20 120,35 112,50
                       C 110,55 112,65 120,68
                       C 135,72 150,75 160,85
                       C 168,95 165,130 162,150
                       C 160,170 155,200 148,195
                       C 142,190 145,170 148,150
                       C 150,130 148,105 138,95
                       C 135,120 125,160 132,205
                       C 138,240 142,260 135,295
                       C 128,320 142,350 135,375
                       C 130,390 145,395 135,395
                       C 125,395 120,380 118,360
                       C 115,330 115,290 110,250
                       C 105,210 102,200 100,200
                       C 98,200 95,210 90,250
                       C 85,290 85,330 82,360
                       C 80,380 75,395 65,395
                       C 55,395 70,390 65,375
                       C 58,350 72,320 65,295
                       C 58,260 62,240 68,205
                       C 75,160 65,120 62,95
                       C 52,105 50,130 52,150
                       C 55,170 58,190 52,195
                       C 45,200 40,170 38,150
                       C 35,130 32,95 40,85
                       C 50,75 65,72 80,68
                       C 88,65 90,55 88,50
                       C 80,35 85,20 100,20
                       Z
                     " 
                     stroke="#5bc0be" 
                     strokeWidth="2" 
                     fill="transparent"
                     style={{ opacity: 0.8 }}
                   />

                   {/* İÇ ANATOMİK KAS ÇİZGİLERİ */}
                   <g stroke="#5bc0be" strokeWidth="1.5" fill="transparent" strokeDasharray="3 3" style={{ opacity: 0.4 }}>
                     <path d="M 100,105 Q 120,105 130,85" />
                     <path d="M 100,105 Q 80,105 70,85" />
                     <path d="M 92,130 Q 100,135 108,130" />
                     <path d="M 92,150 Q 100,155 108,150" />
                     <path d="M 92,170 Q 100,175 108,170" />
                     <path d="M 80,195 Q 100,225 120,195" />
                     <path d="M 55,80 Q 75,100 62,120" />
                     <path d="M 145,80 Q 125,100 138,120" />
                     <path d="M 68,300 Q 55,330 65,370" />
                     <path d="M 132,300 Q 145,330 135,370" />
                   </g>

                   {/* DİZ KAPAKLARI */}
                   <circle cx="68" cy="290" r="7" stroke="#5bc0be" strokeWidth="1.5" fill="transparent" strokeDasharray="2 2" style={{ opacity: 0.6 }} />
                   <circle cx="132" cy="290" r="7" stroke="#5bc0be" strokeWidth="1.5" fill="transparent" strokeDasharray="2 2" style={{ opacity: 0.6 }} />
                 </g>

                 {/* DİJİTAL OMURGA (HAREKETLİ) */}
                 <motion.path 
                   d="M100 50 L100 200" 
                   stroke="#5bc0be" 
                   strokeWidth="3" 
                   fill="transparent" 
                   strokeDasharray="4 6" 
                   style={{ opacity: 0.6 }}
                   animate={{ strokeDashoffset: [0, 100] }} 
                   transition={{ duration: 4, repeat: Infinity, ease: "linear" }} 
                 />

                 {/* BİYOMETRİK TARAYICI LİNYESİ */}
                 <motion.line 
                   x1="0" y1="0" x2="200" y2="0" 
                   stroke="url(#scannerGrad)" strokeWidth="2" 
                   animate={{ y: [-10, 410, -10] }} 
                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} 
                 />

                 {/* ETKİLEŞİMLİ VE GÖRÜNÜR BEYAZ NOKTALAR */}
                 {bodyNodes.map((node) => (
                   <g 
                     key={node.id}
                     onMouseEnter={() => setHoveredNode(node)}
                     onMouseLeave={() => setHoveredNode(null)}
                     onClick={() => {
                        const service = services.find(s => s.title === node.serviceTitle);
                        if (service) setSelectedService(service);
                     }}
                     className="cursor-pointer outline-none group"
                   >
                     {/* GÖRÜNMEZ GENİŞ TIKLAMA ALANI */}
                     <circle cx={node.cx} cy={node.cy} r="25" fill="transparent" />
                     
                     {/* Hedefleme Halkası (Sadece üzerine gelince döner) */}
                     {hoveredNode?.id === node.id && (
                        <motion.circle 
                          cx={node.cx} cy={node.cy} r="18" 
                          stroke="#ffffff" strokeWidth="1.5" fill="transparent" 
                          strokeDasharray="4 4"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                        />
                     )}

                     {/* ARKADAKİ NABIZ EFEKTİ (TURKUAZ) */}
                     <circle 
                        cx={node.cx} cy={node.cy} r="12" 
                        fill="#5bc0be" 
                        fillOpacity={hoveredNode?.id === node.id ? 0.4 : 0.2}
                        className={`transition-all duration-300 ${hoveredNode?.id === node.id ? 'scale-[2.5]' : 'animate-pulse'}`} 
                     />
                     
                     {/* ANA KATI NOKTA (BEMBEYAZ - ASLA SİYAH OLMAZ) */}
                     <circle 
                        cx={node.cx} cy={node.cy} r="6" 
                        fill="#ffffff" 
                        className={`transition-all duration-300 ${hoveredNode?.id === node.id ? 'scale-[1.5]' : ''}`}
                        style={{ filter: "drop-shadow(0 0 8px #5bc0be)" }}
                     />
                   </g>
                 ))}
               </svg>
            </div>

            {/* Dinamik Bilgi Paneli */}
            <div className="w-full lg:w-1/2 min-h-[350px] relative z-20">
              <AnimatePresence mode="wait">
                {hoveredNode ? (
                  <motion.div 
                    key={hoveredNode.id}
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#050814]/90 border border-brand-turquoise/40 p-8 rounded-3xl h-full flex flex-col justify-center relative shadow-[0_0_40px_rgba(91,192,190,0.15)] backdrop-blur-md overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-turquoise opacity-10 blur-[50px] pointer-events-none"></div>

                    <div className="w-14 h-14 bg-brand-turquoise/10 rounded-2xl flex items-center justify-center text-brand-turquoise mb-6 border border-brand-turquoise/30 shadow-[inset_0_0_15px_rgba(91,192,190,0.2)]">
                      <Crosshair size={28} />
                    </div>
                    
                    <span className="text-brand-turquoise font-mono font-bold tracking-[0.2em] text-xs mb-3 uppercase flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-turquoise animate-pulse"></span>
                      Hedef Bölge Analizi
                    </span>
                    
                    <h3 className="text-3xl font-extrabold text-brand-white mb-4">{hoveredNode.name}</h3>
                    <p className="text-brand-gray text-lg mb-8 leading-relaxed">{hoveredNode.desc}</p>
                    
                    <div className="mt-auto border-t border-gray-800 pt-6">
                      <p className="text-xs text-brand-gray/60 mb-3 font-mono uppercase tracking-wider">Tanımlanan Protokol</p>
                      <button 
                        onClick={() => {
                          const service = services.find(s => s.title === hoveredNode.serviceTitle);
                          if (service) setSelectedService(service);
                        }}
                        className="w-full flex items-center justify-between bg-brand-turquoise/5 border border-brand-turquoise/30 p-4 rounded-xl hover:bg-brand-turquoise hover:text-brand-navy transition-all duration-300 group"
                      >
                        <span className="text-brand-turquoise font-semibold group-hover:text-brand-navy transition-colors">{hoveredNode.serviceTitle}</span>
                        <ArrowRight size={20} className="text-brand-turquoise group-hover:text-brand-navy group-hover:translate-x-1 transition-all" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-[#050814]/50 border border-gray-800 p-8 rounded-3xl h-full flex flex-col items-center justify-center text-center border-dashed backdrop-blur-sm"
                  >
                    <div className="relative">
                      <Activity size={64} className="text-gray-700 mb-6 relative z-10" />
                      <div className="absolute inset-0 bg-gray-700 opacity-20 blur-[20px] animate-pulse"></div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-500 mb-2 font-mono">SİSTEM HAZIR</h3>
                    <p className="text-brand-gray max-w-sm">
                      Lütfen tarama işlemi için sol taraftaki tıbbi kas sistemi üzerinden şikayetçi olduğunuz bölgeyi seçin.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* 4. HİZMETLER BÖLÜMÜ */}
      <section id="hizmetler" className="relative w-full py-24 px-6 lg:px-24 bg-[#080d1e] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-white mb-4">Uzmanlık <span className="text-brand-turquoise">Alanlarımız</span></h2>
            <p className="text-brand-gray max-w-2xl mx-auto text-lg">Güncel bilimsel yaklaşımlar ve kişiye özel tedavi protokolleri ile sağlığınıza en güvenli şekilde kavuşun.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-50px" }} 
                transition={{ duration: 0.5, delay: index * 0.1 }} 
                whileHover={{ y: -10 }} 
                onClick={() => setSelectedService(service)}
                className="bg-brand-navy border border-gray-800 p-8 rounded-3xl hover:border-brand-turquoise/50 transition-colors group cursor-pointer"
              >
                <div className="w-16 h-16 bg-[#080d1e] rounded-2xl flex items-center justify-center text-brand-turquoise mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg border border-gray-800">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-white mb-3 group-hover:text-brand-turquoise transition-colors">{service.title}</h3>
                <p className="text-brand-gray leading-relaxed">{service.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-brand-turquoise font-medium text-sm group-hover:gap-4 transition-all">
                    Detayları İncele <ArrowRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BLOG BÖLÜMÜ */}
      <section id="blog" className="relative w-full py-24 px-6 lg:px-24 bg-brand-navy scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-white mb-4">Güncel <span className="text-brand-turquoise">Sağlık Rehberi</span></h2>
              <p className="text-brand-gray text-lg">Sağlıklı hareket ve ağrısız yaşam için hazırladığımız kanıta dayalı makalelerimizi keşfedin.</p>
            </div>
            <button className="flex items-center gap-2 text-brand-turquoise hover:text-brand-white transition-colors font-semibold pb-2">
              Tüm Yazıları İncele <ArrowRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Link href={`/blog/${post.slug}`} key={index}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: index * 0.1 }} className="bg-[#080d1e] rounded-3xl overflow-hidden border border-gray-800 hover:border-brand-turquoise/40 transition-all group cursor-pointer flex flex-col h-full shadow-2xl">
                  <div className="w-full h-48 bg-[#0a1530] relative overflow-hidden flex items-center justify-center border-b border-gray-800/50">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-brand-turquoise bg-brand-turquoise/10 px-3 py-1 rounded-full">{post.category}</span>
                      <span className="text-xs text-brand-gray/70">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-brand-white mb-3 group-hover:text-brand-turquoise transition-colors leading-snug">{post.title}</h3>
                    <p className="text-brand-gray/80 line-clamp-3 mb-6 flex-grow">{post.desc}</p>
                    <div className="flex items-center gap-2 text-brand-turquoise font-medium mt-auto group-hover:gap-4 transition-all">
                      Devamını Oku <ArrowRight size={16} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. İLETİŞİM BÖLÜMÜ */}
      <section id="iletisim" className="relative w-full py-24 px-6 lg:px-24 bg-[#080d1e] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-white mb-4">İletişim & <span className="text-brand-turquoise">Randevu</span></h2>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 bg-brand-navy border border-gray-800 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="w-full lg:w-2/5 bg-gray-800/20 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-brand-white mb-8">Bize Ulaşın</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#080d1e] rounded-full flex items-center justify-center text-brand-turquoise flex-shrink-0 border border-gray-700/50">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="text-brand-white font-medium mb-1">Telefon / WhatsApp</h4>
                      <p className="text-brand-gray/80">+90 541 394 52 87</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#080d1e] rounded-full flex items-center justify-center text-brand-turquoise flex-shrink-0 border border-gray-700/50">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="text-brand-white font-medium mb-1">E-Posta</h4>
                      <p className="text-brand-gray/80">fztberat@gmail.com</p>
                    </div>
                  </div>
                  
                  {/* KONUM EKLENDİ */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#080d1e] rounded-full flex items-center justify-center text-brand-turquoise flex-shrink-0 border border-gray-700/50">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-brand-white font-medium mb-1">Konum</h4>
                      <p className="text-brand-gray/80">RİZE</p>
                    </div>
                  </div>

                  {/* INSTAGRAM EKLENDİ (KÜTÜPHANE BAĞIMSIZ - SVG) */}
                  <div className="flex items-start gap-4">
                    <a href="https://instagram.com/fztberat" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#080d1e] rounded-full flex items-center justify-center text-brand-turquoise flex-shrink-0 border border-gray-700/50 hover:bg-brand-turquoise hover:text-brand-navy transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>
                    <div>
                      <h4 className="text-brand-white font-medium mb-1">Instagram</h4>
                      <a href="https://instagram.com/fztberat" target="_blank" rel="noopener noreferrer" className="text-brand-gray/80 hover:text-brand-turquoise transition-colors">
                        @fztberat
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-3/5 p-8 lg:p-12 relative">
              <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <input type="text" name="user_name" required placeholder="Adınız Soyadınız" className="bg-[#080d1e] border border-gray-700 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-turquoise" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <input type="tel" name="user_phone" required placeholder="05XX XXX XX XX" className="bg-[#080d1e] border border-gray-700 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-turquoise" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <select name="service_type" required className="bg-[#080d1e] border border-gray-700 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-turquoise cursor-pointer">
                    <option value="">Lütfen bir hizmet seçin</option>
                    <option value="Diz ve Menisküs Rehabilitasyonu">Diz ve Menisküs Rehabilitasyonu</option>
                    <option value="Sporcu Sakatlıkları">Sporcu Sakatlıkları</option>
                    <option value="Manuel Terapi">Manuel Terapi</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <textarea name="message" rows={4} placeholder="Mesajınız..." className="bg-[#080d1e] border border-gray-700 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-turquoise resize-none"></textarea>
                </div>
                
                <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 bg-brand-turquoise text-brand-navy font-bold px-8 py-4 rounded-xl hover:bg-opacity-90 transition-all mt-4 disabled:opacity-70">
                  {isSubmitting ? <><Loader2 className="animate-spin" size={20} /> Gönderiliyor...</> : <><Send size={20} /> Randevu Talebi Gönder</>}
                </button>
                {submitStatus === "success" && <p className="text-green-400 text-center font-medium mt-2">Talebiniz alındı!</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="w-full bg-[#050814] py-8 px-6 lg:px-24 border-t border-gray-900 mt-auto text-center">
        <p className="text-brand-gray/40 text-sm">
          © {new Date().getFullYear()} Fzt. Berat Karaca. Tüm Hakları Saklıdır.
        </p>
      </footer>

      {/* MODAL PENCERESİ */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#050814]/80 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-brand-navy border border-gray-800 rounded-[2rem] p-8 max-w-2xl w-full relative shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
               <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-turquoise opacity-10 blur-[80px] rounded-full pointer-events-none"></div>

               <button onClick={() => setSelectedService(null)} className="absolute top-6 right-6 z-50 text-brand-gray hover:text-brand-white bg-gray-800/80 hover:bg-gray-700 p-2 rounded-full transition-all cursor-pointer">
                 <X size={20} />
               </button>
               
               <div className="flex items-center gap-4 mb-6 relative z-10 pr-10">
                 <div className="w-16 h-16 bg-[#080d1e] rounded-2xl flex items-center justify-center text-brand-turquoise border border-gray-800 shadow-inner flex-shrink-0">
                    {selectedService.icon}
                 </div>
                 <h3 className="text-2xl md:text-3xl font-bold text-brand-white leading-tight">{selectedService.title}</h3>
               </div>

               <div className="relative z-10">
                 <p className="text-brand-gray/90 leading-relaxed mb-8 text-lg">{selectedService.details}</p>
                 
                 <h4 className="text-brand-white font-semibold mb-4 flex items-center gap-2">
                   <Activity size={20} className="text-brand-turquoise"/> Tedavi Süreci:
                 </h4>
                 
                 <ul className="space-y-3 mb-8 bg-[#080d1e] p-6 rounded-2xl border border-gray-800/50">
                   {selectedService.process.map((step, i) => (
                     <li key={i} className="flex items-center gap-3 text-brand-gray">
                       <div className="w-6 h-6 rounded-full bg-brand-turquoise/10 flex items-center justify-center flex-shrink-0">
                         <span className="text-brand-turquoise font-bold text-sm">{i + 1}</span>
                       </div>
                       {step}
                     </li>
                   ))}
                 </ul>

                 <button 
                   onClick={() => {
                     setSelectedService(null);
                     document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' });
                   }} 
                   className="w-full bg-brand-turquoise text-brand-navy font-bold py-4 rounded-xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
                 >
                   <Calendar size={20} />
                   Bu Hizmet İçin Randevu Al
                 </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* FLOATING BUTONLAR (WHATSAPP & ASİSTAN) */}
      {/* ------------------------------------------------------------- */}
      
      {/* Sol Alt: Akıllı Asistan Butonu */}
      <button 
        onClick={() => setIsTriageOpen(true)}
        className="fixed bottom-6 left-6 z-[90] bg-[#080d1e] border-2 border-brand-turquoise text-brand-turquoise p-4 rounded-full shadow-[0_0_20px_rgba(91,192,190,0.4)] hover:bg-brand-turquoise hover:text-brand-navy hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        title="Akıllı Ön Değerlendirme"
      >
        <Bot size={32} className="group-hover:animate-pulse" />
      </button>

      {/* Akıllı Asistan Modalı */}
      <AnimatePresence>
        {isTriageOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#050814]/80 backdrop-blur-md" onClick={() => setIsTriageOpen(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} 
              className="bg-brand-navy border border-brand-turquoise/30 rounded-[2rem] p-6 md:p-10 max-w-lg w-full relative shadow-[0_0_50px_rgba(91,192,190,0.15)] overflow-hidden" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-turquoise opacity-10 blur-[80px] rounded-full pointer-events-none"></div>
              <button onClick={() => setIsTriageOpen(false)} className="absolute top-6 right-6 z-50 text-gray-400 hover:text-white bg-gray-800/80 hover:bg-gray-700 p-2 rounded-full transition-all"><X size={20} /></button>

              <div className="flex items-center justify-between mb-8 relative z-10 border-b border-gray-800 pb-4 pr-10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-turquoise/10 rounded-full flex items-center justify-center text-brand-turquoise border border-brand-turquoise/20 shadow-inner flex-shrink-0">
                    <Stethoscope size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-tight">Akıllı Asistan</h3>
                    <p className="text-xs text-brand-turquoise font-mono uppercase tracking-wider">Ön Değerlendirme</p>
                  </div>
                </div>
                {triageStep > 1 && triageStep < 4 && (
                  <button onClick={resetTriage} className="text-gray-500 hover:text-brand-turquoise transition-colors flex items-center gap-1 text-sm font-medium">
                    <RotateCcw size={16} /> Başa Dön
                  </button>
                )}
              </div>

              <div className="relative z-10 min-h-[250px] flex flex-col justify-center">
                {/* ADIM 1: BÖLGE */}
                {triageStep === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h4 className="text-lg font-semibold text-white mb-4">Şikayetiniz hangi bölgede?</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {["Diz", "Bel", "Boyun", "Omuz", "Ayak Bileği", "Sırt", "Kalça", "Diğer"].map(item => (
                        <button key={item} onClick={() => handleTriageSelect('region', item)} className="bg-[#080d1e] border border-gray-800 text-gray-300 hover:border-brand-turquoise hover:text-brand-turquoise p-4 rounded-xl text-sm font-medium transition-all text-left">
                          {item}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ADIM 2: AĞRI TİPİ */}
                {triageStep === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h4 className="text-lg font-semibold text-white mb-4">Ağrıyı nasıl tarif edersiniz?</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {["Keskin / Bıçak saplanır gibi", "Yanıcı / Uyuşma ve Karıncalanma", "Künt / Yaygın ve Sızlayıcı", "Sadece hareketle artan / Mekanik"].map(item => (
                        <button key={item} onClick={() => handleTriageSelect('painType', item)} className="bg-[#080d1e] border border-gray-800 text-gray-300 hover:border-brand-turquoise hover:text-brand-turquoise p-4 rounded-xl text-sm font-medium transition-all text-left">
                          {item}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ADIM 3: SÜRE */}
                {triageStep === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h4 className="text-lg font-semibold text-white mb-4">Bu şikayet ne zamandır devam ediyor?</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {["Yeni başladı (1-3 gün)", "Yakın zaman (1-4 hafta)", "Bir süredir var (1-3 ay)", "Uzun süredir var (3 aydan fazla / Kronik)"].map(item => (
                        <button key={item} onClick={() => handleTriageSelect('duration', item)} className="bg-[#080d1e] border border-gray-800 text-gray-300 hover:border-brand-turquoise hover:text-brand-turquoise p-4 rounded-xl text-sm font-medium transition-all text-left">
                          {item}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ADIM 4: SONUÇ VE GÖNDERİM */}
                {triageStep === 4 && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                    <div className="w-20 h-20 bg-brand-turquoise/20 text-brand-turquoise rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">Ön Değerlendirme Tamamlandı</h4>
                    <p className="text-gray-400 text-sm mb-8 px-4">Verdiğiniz bilgiler ışığında size en uygun tedavi protokolünü planlayabilmemiz için lütfen bu bilgileri bize WhatsApp üzerinden iletin.</p>
                    
                    <a 
                      href={getWhatsAppTriageLink()} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] text-white font-bold py-4 px-6 rounded-xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(37,211,102,0.3)]"
                      onClick={() => setIsTriageOpen(false)}
                    >
                      <MessageSquare size={20} />
                      WhatsApp ile Sonucu Gönder
                    </a>
                  </motion.div>
                )}
              </div>

              {/* Progress Bar (Sadece 1-3. adımlar) */}
              {triageStep < 4 && (
                <div className="mt-8 flex justify-center gap-2">
                  {[1, 2, 3].map(step => (
                    <div key={step} className={`h-1.5 rounded-full transition-all duration-500 ${step <= triageStep ? 'w-8 bg-brand-turquoise' : 'w-4 bg-gray-800'}`} />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sağ Alt: Sabit WhatsApp Butonu */}
      <a 
        href="https://wa.me/905413945287" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[90] bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        title="WhatsApp'tan Ulaşın"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M12.031 21.0532C10.5186 21.0532 9.0531 20.655 7.7607 19.919L7.5457 19.7915L2.8368 21.0264L4.0955 16.4259L3.9554 16.2023C3.1557 14.9272 2.7335 13.4147 2.7335 11.8741C2.7335 6.7573 6.9016 2.5892 12.0183 2.5892C14.4984 2.5892 16.8288 3.5539 18.583 5.3081C20.3372 7.0623 21.302 9.3926 21.302 11.8727C21.302 16.9894 17.1339 21.1575 12.0171 21.1575H12.0312V21.0532ZM12.031 4.2215C9.9881 4.2215 8.0676 5.0163 6.6231 6.4608C5.1786 7.9052 4.3837 9.8258 4.3837 11.8687C4.3837 13.2505 4.757 14.596 5.4674 15.7656L5.7338 16.1897L4.8519 19.419L8.1568 18.5524L8.5959 18.8131C9.7291 19.4671 11.0242 19.8242 12.3552 19.8242C16.8047 19.8242 20.4278 16.2011 20.4278 11.7516C20.4278 9.5897 19.5866 7.5513 18.0583 6.023C16.5301 4.4947 14.4917 3.6534 12.3298 3.6534H12.031V4.2215ZM16.6341 14.1502C16.3813 14.0239 15.1384 13.413 14.9067 13.3288C14.675 13.2445 14.5065 13.2024 14.338 13.4552C14.1695 13.7079 13.685 14.2766 13.5375 14.4451C13.3901 14.6136 13.2426 14.6346 12.9898 14.5083C12.737 14.3819 11.922 14.1155 10.9573 13.2539C10.1873 12.5647 9.6675 11.7274 9.52 11.4746C9.3725 11.2218 9.5042 11.0849 9.6306 10.9585C9.7464 10.8427 9.8833 10.6636 10.0097 10.5162C10.136 10.3687 10.1782 10.2634 10.2624 10.0949C10.3467 9.9264 10.3045 9.7789 10.2413 9.6525C10.1782 9.5262 9.6726 8.2834 9.462 7.7778C9.2567 7.288 9.0494 7.3557 8.899 7.3486C8.7561 7.3414 8.5876 7.3414 8.4191 7.3414C8.2506 7.3414 7.9767 7.4046 7.745 7.6574C7.5133 7.9101 6.8603 8.5209 6.8603 9.7637C6.8603 11.0065 7.766 12.2071 7.8924 12.3756C8.0188 12.5441 9.6726 15.0928 12.1969 16.188C12.7972 16.4478 13.2662 16.6027 13.6395 16.7214C14.2423 16.9138 14.7869 16.885 15.2201 16.8184C15.7051 16.7441 16.713 16.2081 16.9237 15.6183C17.1343 15.0285 17.1343 14.5229 17.0711 14.4176C17.0079 14.3123 16.8394 14.2491 16.5866 14.1227H16.6341Z"/>
        </svg>
      </a>

    </main>
  );
}