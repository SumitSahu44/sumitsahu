export type ProjectPlatform = "shopify" | "custom";

export const PLATFORM_LABELS: Record<ProjectPlatform, string> = {
  shopify: "Shopify",
  custom: "Custom Code",
};

export interface ProjectItem {
  id: string;
  preview: string;
  name: string;
  platform: ProjectPlatform;
  category: string;
  domain: string;
  url: string;
  summary: string;
  highlights: readonly string[];
  surface: string;
  accent: string;
}

export interface ResolvedProjectItem extends ProjectItem {
  screenshot: string | null;
}

export const projects: readonly ProjectItem[] = [
  {
    id: "01",
    preview: "deshi-tokri",
    name: "Deshi Tokri",
    platform: "shopify",
    category: "Food & beverage storefront",
    domain: "deshitokri.com",
    url: "https://www.deshitokri.com/",
    summary: "An online shop for traditional Indian snacks, including thekua, namak para, and snack bundles.",
    highlights: ["Product catalogue", "Snack bundles", "Online shopping"],
    surface: "#3e2218",
    accent: "#f5b46e",
  },
  {
    id: "02",
    preview: "ked",
    name: "KED",
    platform: "custom",
    category: "Event decoration storefront",
    domain: "ked.co.in",
    url: "https://ked.co.in/",
    summary: "An event decoration website for browsing balloon décor and themed setups for birthdays and other celebrations.",
    highlights: ["Decoration collections", "Event categories", "Order tracking"],
    surface: "#202521",
    accent: "#c3d8c2",
  },
  {
    id: "03",
    preview: "dreamy-design",
    name: "Dreamy Design",
    platform: "shopify",
    category: "Handmade gifts storefront",
    domain: "dreamydesign.co.in",
    url: "https://dreamydesign.co.in/",
    summary: "An online shop for handmade gifts, from soy candles and clay magnets to resin pieces and festive hampers.",
    highlights: ["Collection pages", "Product catalogue", "Wishlist"],
    surface: "#38242e",
    accent: "#f0bed2",
  },
  {
    id: "04",
    preview: "noorzaar",
    name: "Noorzaar",
    platform: "custom",
    category: "Fashion storefront",
    domain: "noorzaar.in",
    url: "https://noorzaar.in/",
    summary: "A fashion storefront for browsing designer collections, seasonal edits, and best sellers.",
    highlights: ["Designer collections", "Seasonal edits", "Product catalogue"],
    surface: "#34252b",
    accent: "#ecd5ac",
  },
];
