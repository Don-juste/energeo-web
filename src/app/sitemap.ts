import type { MetadataRoute } from "next";
import { urlAbsolue } from "@/lib/site";

// Les pages à montrer à Google. /telecharger n'y est pas : c'est une page de passage vers les stores.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: urlAbsolue("/"), changeFrequency: "monthly", priority: 1 },
    { url: urlAbsolue("/conditions"), changeFrequency: "yearly", priority: 0.3 },
    { url: urlAbsolue("/confidentialite"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
