import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Eturf — Book Indoor Sports Venues in Bangladesh",
    short_name: "Eturf",
    description:
      "The elite booking platform for indoor sports venues across Bangladesh. Find the perfect pitch, check real-time availability, and secure your slot in seconds.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#ccff00",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
