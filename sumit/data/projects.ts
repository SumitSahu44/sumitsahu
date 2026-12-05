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
    platform: "shopify",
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
    platform: "shopify",
    category: "Fashion storefront",
    domain: "noorzaar.in",
    url: "https://noorzaar.in/",
    summary: "A fashion storefront for browsing designer collections, seasonal edits, and best sellers.",
    highlights: ["Designer collections", "Seasonal edits", "Product catalogue"],
    surface: "#34252b",
    accent: "#ecd5ac",
  },
  {
    id: "05",
    preview: "socialadda360",
    name: "Social Adda 360",
    platform: "custom",
    category: "MERN Stack · IT services & digital agency",
    domain: "socialadda360.com",
    url: "https://socialadda360.com/",
    summary: "An IT services and digital agency website highlighting custom software, web solutions, and digital services for growing businesses.",
    highlights: ["MERN Stack", "IT services", "Agency website"],
    surface: "#282138",
    accent: "#c9b8ff",
  },
  {
    id: "06",
    preview: "myorthopedicsurgeon",
    name: "My Orthopedic Surgeon",
    platform: "custom",
    category: "MERN Stack · Healthcare & doctor website",
    domain: "myorthopedicsurgeon.com",
    url: "https://myorthopedicsurgeon.com/",
    summary: "A dedicated medical website for Dr. Vipin, an orthopedic surgeon, presenting orthopedic treatments, surgical expertise, and patient consultation details.",
    highlights: ["MERN Stack", "Dr. Vipin", "Orthopedic care"],
    surface: "#192b2e",
    accent: "#8bd3dd",
  },
  {
    id: "07",
    preview: "medverzeducation",
    name: "Medverz Education",
    platform: "custom",
    category: "MERN Stack · MBBS abroad consultancy",
    domain: "medverzeducation.com",
    url: "https://www.medverzeducation.com/",
    summary: "An international MBBS abroad consultancy platform helping students secure university admissions across 13+ countries, with complete visa, passport, and documentation support.",
    highlights: ["MERN Stack", "13+ countries", "Admissions & visa support"],
    surface: "#182838",
    accent: "#8fc8ff",
  },
  {
    id: "08",
    preview: "miswakgeneraltrading",
    name: "Miswak General Trading",
    platform: "custom",
    category: "MERN Stack · International trade website",
    domain: "miswakgeneraltrading.com",
    url: "https://miswakgeneraltrading.com/",
    summary: "An informational corporate website for an international miswak stick supplier, showcasing product quality, global supply capabilities, and trade inquiries.",
    highlights: ["MERN Stack", "International supplier", "Informational website"],
    surface: "#1f2c22",
    accent: "#a7d7ab",
  },
];
