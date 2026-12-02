import type { MetadataRoute } from "next";

export const dynamic = "force-static";


export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "امیر متفکر | Amir Motefaker",
    short_name: "Amir Motefaker",
    description:
      "Official website of Amir Motefaker — entrepreneur and technology product builder. AI products, technology, digital ecosystems and innovation.",
    start_url: "/fa",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/assets/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/assets/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}