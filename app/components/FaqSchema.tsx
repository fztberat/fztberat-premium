export default function FaqSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Fizyoterapiye gitmeden önce MR çektirmem gerekir mi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hayır. Birçok kas-iskelet sistemi probleminde önce fizyoterapist değerlendirmesi yapılabilir. Gerekli görülmesi halinde ileri görüntüleme önerilebilir."
        }
      },
      {
        "@type": "Question",
        name: "İlk değerlendirme ne kadar sürer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "İlk değerlendirme ortalama 45-60 dakika sürer. Bu süreçte ayrıntılı analiz yapılarak kişiye özel tedavi planı hazırlanır."
        }
      },
      {
        "@type": "Question",
        name: "Spor yaralanmalarında rehabilitasyon ne kadar sürer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yaralanmanın türüne göre değişmekle birlikte rehabilitasyon süresi kişiye özel planlanır."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}