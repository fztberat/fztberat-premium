"use client";

import { motion } from "framer-motion";
import { 
  ArrowLeft, Clock, Calendar as CalendarIcon, User, 
  ChevronRight, CheckCircle2, ArrowRight, Lightbulb, XCircle
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";

const blogData: Record<string, any> = {
  "on-capraz-bag-ameliyati-sonrasi": {
    title: "Ön Çapraz Bağ Ameliyatı Sonrası Sahaya Ne Zaman Dönülür?",
    category: "Sporcu Rehabilitasyonu",
    date: "26 Haziran 2026",
    readTime: "5 dk okuma",
    image: "/blog-1.jpg",
    content: (
      <>
        <p className="text-xl md:text-2xl text-brand-white font-light mb-12 leading-[1.8] tracking-wide">
          Ön çapraz bağ (ÖÇB) yaralanmaları ve sonrasındaki cerrahi süreç, bir sporcunun kariyerindeki en zorlu dönemlerden biridir. Ameliyat masasından kalktıktan sonra her sporcunun aklındaki tek bir soru vardır: <span className="text-brand-turquoise font-medium">"Ne zaman yeşil sahaya döneceğim?"</span>
        </p>

        <p className="mb-12 text-brand-gray/80 leading-loose text-lg font-light">
          Geçmişte bu soruya sadece "6 ay" veya "9 ay" gibi zamana dayalı düz cevaplar verilirdi. Ancak modern spor fizyoterapisi bize zamanın tek başına hiçbir anlam ifade etmediğini, asıl önemli olanın <strong className="text-brand-white font-medium">"kriterlere dayalı ilerleme"</strong> olduğunu gösteriyor.
        </p>
        
        <h2 className="text-3xl font-bold text-brand-white mt-16 mb-8 tracking-tight">Zaman mı, Kriter mi?</h2>
        <p className="mb-16 text-brand-gray/80 leading-loose text-lg font-light">
          Graftın (yeni bağın) biyolojik olarak kemiğe kaynama ve olgunlaşma süreci (ligamentizasyon) elbette zaman alır ve bu süreç genellikle 6 ila 9 ay arasında yoğunlaşır. Ancak iki bacak arasındaki kuvvet dengesi eşitlenmeden, nöromusküler kontrol geri kazanılmadan sadece takvime bakarak sahaya dönmek, ikinci bir yırtılma riskini %30'lara kadar artırır.
        </p>
        
        <h3 className="text-2xl font-bold text-brand-white mt-16 mb-12">Kademeli Dönüş Protokolü</h3>
        
        {/* KUTUSUZ FERAH TASARIM */}
        <div className="not-prose grid grid-cols-1 md:grid-cols-3 gap-12 my-16">
          <div className="group">
            <span className="text-6xl font-black text-brand-turquoise/20 block mb-6 transition-colors duration-500 group-hover:text-brand-turquoise/40">01</span>
            <h4 className="text-xl font-bold text-brand-white mb-4">Akut Evre</h4>
            <p className="text-brand-gray/80 text-base leading-loose font-light">Ameliyat sonrası ilk haftalarda hedef ödemi kontrol altına almak, diz eklem hareket açıklığını geri kazanmak ve Quadriceps kasını uyandırmaktır.</p>
          </div>
          <div className="group">
            <span className="text-6xl font-black text-brand-turquoise/20 block mb-6 transition-colors duration-500 group-hover:text-brand-turquoise/40">02</span>
            <h4 className="text-xl font-bold text-brand-white mb-4">Kuvvet Evresi</h4>
            <p className="text-brand-gray/80 text-base leading-loose font-light">Diz ağrısız hale geldiğinde, tüm alt ekstremite zincirini (Gluteal, Hamstring, Calf) içine alan bütüncül bir kuvvetlendirme başlar.</p>
          </div>
          <div className="group">
            <span className="text-6xl font-black text-brand-turquoise/20 block mb-6 transition-colors duration-500 group-hover:text-brand-turquoise/40">03</span>
            <h4 className="text-xl font-bold text-brand-white mb-4">Çeviklik Evresi</h4>
            <p className="text-brand-gray/80 text-base leading-loose font-light">Düz koşulardan yön değiştirmeli koşulara, sıçrama ve ani durma egzersizlerine geçiş. Reaksiyon süresi hedeflenir.</p>
          </div>
        </div>

        {/* ZARİF ALINTI TASARIMI */}
        <blockquote className="not-prose border-l-2 border-brand-turquoise pl-8 md:pl-12 my-20">
            <Lightbulb className="text-brand-turquoise mb-6" size={32} />
            <p className="m-0 text-2xl md:text-3xl italic text-brand-white font-light leading-[1.6]">
              "Ön çapraz bağ ameliyatı sonrası sahaya dönüş bir piyango değildir; tamamen bilimsel testlerin, disiplinli bir egzersiz reçetesinin ve bütüncül bir hareket analizinin sonucudur."
            </p>
        </blockquote>
      </>
    )
  },
  "meniskus-yirtigi-yurumek-zararli-mi": {
    title: "Menisküs Yırtığında Yürümek Zararlı Mı? Doğru Bilinen Yanlışlar",
    category: "Ortopedik Rehabilitasyon",
    date: "20 Haziran 2026",
    readTime: "4 dk okuma",
    image: "/blog-1.jpg",
    content: (
      <>
        <p className="text-xl md:text-2xl text-brand-white font-light mb-12 leading-[1.8] tracking-wide">
          Eklemlerimizde adeta birer "amortisör" görevi gören menisküs dokuları yaralandığında, bireylerde genellikle büyük bir hareket korkusu (kinezyofobi) başlar. Çoğu danışan, dizini korumak amacıyla yürümeyi tamamen bırakır.
        </p>
        
        <h2 className="text-3xl font-bold text-brand-white mt-16 mb-16 tracking-tight">Efsaneler ve Gerçekler</h2>
        
        {/* KUTUSUZ TYPOGRAPHY TABANLI KARŞILAŞTIRMA */}
        <div className="not-prose space-y-20 my-16">
          
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <XCircle className="text-red-400 flex-shrink-0 mt-1" size={28} />
              <div>
                <h4 className="text-red-400 font-bold tracking-widest uppercase text-sm mb-2">Efsane</h4>
                <p className="text-2xl text-brand-white font-medium">"Menisküsüm yırtıldı, artık hiç yürümemeliyim."</p>
              </div>
            </div>
            <div className="pl-4 md:pl-11">
              <div className="border-l-2 border-brand-turquoise/50 pl-6 md:pl-8 py-2">
                <h4 className="text-brand-turquoise font-bold tracking-widest uppercase text-sm mb-4">Gerçek</h4>
                <p className="text-brand-gray/80 leading-loose text-lg font-light">Akut yaralanma ve yoğun ödem dönemi hariç, düz zeminde doğru bir postür ile yürümek <strong>menisküse zarar vermez.</strong> Tam tersine, eklemin hareket etmesi eklem sıvısının sirkülasyonunu sağlar. Menisküsün iç bölgelerinde kanlanma olmadığı için bu doku ancak eklem sıvısının hareketiyle beslenir ve iyileşir.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <XCircle className="text-red-400 flex-shrink-0 mt-1" size={28} />
              <div>
                <h4 className="text-red-400 font-bold tracking-widest uppercase text-sm mb-2">Efsane</h4>
                <p className="text-2xl text-brand-white font-medium">"Her menisküs yırtığı mutlaka ameliyat edilmelidir."</p>
              </div>
            </div>
            <div className="pl-4 md:pl-11">
              <div className="border-l-2 border-brand-turquoise/50 pl-6 md:pl-8 py-2">
                <h4 className="text-brand-turquoise font-bold tracking-widest uppercase text-sm mb-4">Gerçek</h4>
                <p className="text-brand-gray/80 leading-loose text-lg font-light">Güncel ortopedik kılavuzlar, özellikle dejeneratif (yıpranmaya bağlı) yırtıklarda ilk seçeneğin cerrahi değil, <strong>"Kişiye Özel Fizyoterapi"</strong> olduğunu gösteriyor. Diz çevresi kasları güçlü olduğunda, menisküs üzerindeki mekanik stres azalır ve şikayetler ortadan kalkar.</p>
              </div>
            </div>
          </div>

        </div>
        
        <h3 className="text-2xl font-bold text-brand-white mt-20 mb-10">Yürürken Nelere Dikkat Edilmeli?</h3>
        
        <div className="not-prose flex flex-col md:flex-row gap-12 my-12">
          <div className="flex-1">
            <h4 className="text-brand-turquoise font-bold text-xl mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-turquoise"></span> Zemin Seçimi
            </h4>
            <p className="text-brand-gray/80 text-lg leading-loose font-light">Engebeli, taşlı veya aşırı yokuşlu zeminler yerine düz ve şok emici alanları (koşu pistleri, düz asfalt) tercih edin.</p>
          </div>
          <div className="flex-1">
            <h4 className="text-brand-turquoise font-bold text-xl mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-turquoise"></span> Rotasyondan Kaçının
            </h4>
            <p className="text-brand-gray/80 text-lg leading-loose font-light">Bacağınız yere sabit basarken gövdenizi aniden döndürmeyin. Menisküsü en çok zorlayan hareket bu eksen dönmeleridir.</p>
          </div>
        </div>
      </>
    )
  },
  "bel-fitigi-tehlikeli-hareketler": {
    title: "Bel Fıtığında Kaçınılması Gereken 5 Tehlikeli Hareket",
    category: "Omurga Sağlığı",
    date: "15 Haziran 2026",
    readTime: "5 dk okuma",
    image: "/blog-1.jpg",
    content: (
      <>
        <p className="text-xl md:text-2xl text-brand-white font-light mb-16 leading-[1.8] tracking-wide">
          Bel fıtığı (lumbar disk hernisi), omurgamızın arasındaki disklerin deforme olup sinirlere baskı yapması durumudur. Birçok hasta <span className="italic text-brand-gray">"Ağrım tam geçmişti ama evde bir hareket yaptım, her şey başa döndü"</span> der.
        </p>

        <h2 className="text-3xl font-bold text-brand-white mt-16 mb-16 tracking-tight">Fıtığı Tetikleyen Kesin Hatalar</h2>
        
        {/* MİNİMAL LİSTE TASARIMI */}
        <div className="not-prose space-y-16 mt-12">
          
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <span className="text-5xl font-black text-brand-turquoise opacity-50 mt-1 flex-shrink-0">01</span>
            <div>
              <h4 className="text-brand-white font-bold text-2xl mb-4">Eğilme ve Dönme Kombinasyonu</h4>
              <p className="text-brand-gray/80 leading-loose text-lg font-light">Yerden bir şey almak için dizleri bükmeden öne doğru eğilip, tam o esnada yandaki bir sehpaya uzanmak diski iki zıt yönden sıkıştırır ve dış çeperin yırtılmasına zemin hazırlar.</p>
            </div>
          </div>

          <div className="w-full h-px bg-gray-800/50"></div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <span className="text-5xl font-black text-brand-turquoise opacity-50 mt-1 flex-shrink-0">02</span>
            <div>
              <h4 className="text-brand-white font-bold text-2xl mb-4">Ağır Yükleri Uzakta Taşımak</h4>
              <p className="text-brand-gray/80 leading-loose text-lg font-light">Bir cisim gövdenizden ne kadar uzaktaysa, belinize binen moment (yük) fizik kuralları gereği katlanarak artar. Ağırlığı her zaman gövdenize olabildiğince yakın tutun.</p>
            </div>
          </div>

          <div className="w-full h-px bg-gray-800/50"></div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <span className="text-5xl font-black text-brand-turquoise opacity-50 mt-1 flex-shrink-0">03</span>
            <div>
              <h4 className="text-brand-white font-bold text-2xl mb-4">Kambur (Slump) Pozisyonda Oturmak</h4>
              <p className="text-brand-gray/80 leading-loose text-lg font-light">Ofis koltuğunda veya arabada arkaya doğru kaykılarak oturmak, bel omurlarındaki doğal kıvrımı tersine çevirir. Bu pozisyon, disklerin sinir köklerine doğru taşmasına mekanik baskı uygular.</p>
            </div>
          </div>

        </div>

        <blockquote className="not-prose border-l-2 border-brand-turquoise pl-8 md:pl-12 my-24">
            <p className="m-0 text-2xl md:text-3xl italic text-brand-white font-light leading-[1.6]">
              "Rehabilitasyonda ana amacımız ağrı bölgesine lokal olarak bakmak değil; kalça mobilizasyonunu artırarak bel omurlarının gereksiz hareket etmesini engellemektedir."
            </p>
        </blockquote>
      </>
    )
  }
};

export default function BlogPost() {
  const params = useParams();
  
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const post = blogData[slug];

  if (!post) {
    return (
      <main className="min-h-screen bg-brand-navy flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
        <h1 className="text-8xl font-black text-brand-turquoise mb-4 tracking-tighter">404</h1>
        <h2 className="text-2xl font-bold text-brand-white mb-6">Makale Bulunamadı</h2>
        <Link href="/#blog" className="text-brand-turquoise font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">
          <ArrowLeft size={20} /> Sağlık Rehberine Dön
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-brand-navy pb-32 pt-32 px-6 lg:px-24">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Üst Geri Dönüş Linki */}
        <Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-medium text-brand-gray hover:text-brand-turquoise transition-colors mb-16 uppercase tracking-widest">
          <ArrowLeft size={16} /> Sağlık Rehberi
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">
          
          {/* SOL TARAF: Ferah Makale Alanı */}
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              
              <div className="flex gap-6 mb-8 text-sm font-medium text-brand-gray uppercase tracking-widest">
                <span className="text-brand-turquoise">{post.category}</span>
                <span>•</span>
                <span className="flex items-center gap-2"><Clock size={14} /> {post.readTime}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-white leading-[1.1] mb-12 tracking-tight">
                {post.title}
              </h1>

              {/* Yazar Bilgisi (Kutusuz) */}
              <div className="flex items-center gap-4 py-8 mb-12 border-y border-gray-800/50">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center relative overflow-hidden">
                   <Image src="/profil.jpg" alt="Berat Karaca" fill className="object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
                <div>
                  <p className="text-brand-white font-bold text-base tracking-wide">Fzt. Berat Karaca</p>
                  <p className="text-brand-gray text-sm">{post.date}</p>
                </div>
              </div>

            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="w-full aspect-[21/9] bg-gray-900/40 rounded-3xl mb-16 relative overflow-hidden">
               <Image src={post.image} alt={post.title} fill className="object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </motion.div>

            {/* İçerik Gövdesi */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="prose prose-invert max-w-none">
              {post.content}
            </motion.div>
          </div>

          {/* SAĞ TARAF: Minimalist Randevu Kartı */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-[#050814] border border-gray-800/60 rounded-3xl p-8 md:p-10 text-center">
              <h3 className="text-2xl font-black text-brand-white mb-4 tracking-tight">Harekete Geçin</h3>
              <p className="text-brand-gray/80 text-base mb-10 leading-relaxed font-light">
                Ağrılarınızın günlük yaşantınızı kısıtlamasına izin vermeyin. Bütüncül analiz ve randevu için uzman değerlendirmesi alın.
              </p>
              <Link href="/#iletisim" className="inline-block w-full bg-brand-white text-brand-navy font-bold py-4 rounded-full hover:bg-brand-turquoise hover:text-brand-navy transition-colors duration-300">
                Randevu Başvurusu
              </Link>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}