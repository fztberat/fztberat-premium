export default function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.fztberat.com/#person",
        name: "Berat Karaca",
        jobTitle: "Fizyoterapist",
        image: "https://www.fztberat.com/profill.png",
        url: "https://www.fztberat.com",
        sameAs: [
          "https://instagram.com/fztberat"
        ]
      },
      {
        "@type": "MedicalBusiness",
        "@id": "https://www.fztberat.com/#business",
        name: "Fizyoterapist Berat Karaca",
        image: "https://www.fztberat.com/profill.png",
        url: "https://www.fztberat.com",
        telephone: "+905413945287",
        email: "fztberat@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rize",
          addressCountry: "TR"
        },
        areaServed: "Rize",
        priceRange: "₺₺",
        medicalSpecialty: [
          "Sports Rehabilitation",
          "Manual Therapy",
          "Orthopedic Rehabilitation"
        ]
      },
      {
        "@type": "WebSite",
        url: "https://www.fztberat.com",
        name: "Fizyoterapist Berat Karaca"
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