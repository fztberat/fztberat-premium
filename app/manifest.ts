import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fizyoterapist Berat Karaca",

    short_name: "Fzt Berat",

    description:
      "Rize'de Sporcu Rehabilitasyonu, Manuel Terapi ve Ortopedik Rehabilitasyon",

    start_url: "/",

    display: "standalone",

    background_color: "#07111F",

    theme_color: "#5BC0BE",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}