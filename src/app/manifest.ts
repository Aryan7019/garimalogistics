import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Garima Logistics — Business Beyond Boundaries",
    short_name: "Garima Logistics",
    description:
      "Pan-India road transportation, Car Rental Service, and turnkey logistics solutions since 2005.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#076d4b",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
