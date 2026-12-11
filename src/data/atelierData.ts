export const BRAND_CONFIG = {
  name: "The Wedding Atelier",
  tagline: "Your Story. Our Artistry.",
  footerTagline: "Crafting celebrations. Creating forever memories.",
  email: "hello@theweddingatelier.com",
  phoneDisplay: "+91 98765 43210",
  whatsappNumber: "919876543210",
  location: "India",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "wedding-planning",
    title: "Wedding Planning",
    description:
      "From intimate ceremonies to grand celebrations, we plan every detail with perfection.",
    image: "/images/curated/indian-mandap.jpg",
    tag: "Bespoke Weddings",
  },
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    description:
      "Extraordinary wedding experiences in breathtaking destinations.",
    image: "/images/curated/destination-celebration.jpg",
    tag: "Global & Palace Venues",
  },
  {
    id: "corporate-events",
    title: "Corporate Events",
    description:
      "Professional events and memorable corporate experiences.",
    image: "/images/curated/service-corporate-v2.jpg",
    tag: "Executive Galas",
  },
  {
    id: "private-celebrations",
    title: "Private Celebrations",
    description:
      "Birthdays, anniversaries, engagements, and exclusive celebrations.",
    image: "/images/curated/service-private-v2.jpg",
    tag: "Intimate Soirées",
  },
];

export type GalleryCategory = "ALL" | "WEDDINGS" | "DESTINATION" | "CELEBRATIONS";

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, "ALL">;
  image: string;
  aspectClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "ALL",
  "WEDDINGS",
  "DESTINATION",
  "CELEBRATIONS",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mandap-palace",
    title: "Royal Heritage Mandap",
    subtitle: "Grand Courtyard Ceremony",
    category: "WEDDINGS",
    image: "/images/curated/mandap.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "floral-stage",
    title: "Bridal Floral Stage",
    subtitle: "Evening Reception Architecture",
    category: "WEDDINGS",
    image: "/images/curated/stage-bridal.jpg",
    aspectClass: "aspect-square",
  },
  {
    id: "candlelit-reception",
    title: "Candlelit Grand Reception",
    subtitle: "Champagne & Ivory Styling",
    category: "CELEBRATIONS",
    image: "/images/curated/elegancia-reception.jpg",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "haldi-courtyard",
    title: "Vibrant Marigold Haldi",
    subtitle: "Traditional Morning Rituals",
    category: "CELEBRATIONS",
    image: "/images/curated/haldi-marigold.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "golden-grandeur",
    title: "Golden Grandeur Soirée",
    subtitle: "Destination Palace Celebration",
    category: "DESTINATION",
    image: "/images/curated/golden-grandeur.jpg",
    aspectClass: "aspect-square",
  },
  {
    id: "whimsical-aisle",
    title: "Floral Passageway",
    subtitle: "Bespoke Ceremony Entrance",
    category: "DESTINATION",
    image: "/images/curated/whimsical-passageway.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "wedding-mandaps",
    title: "Ivory & Rose Mandap",
    subtitle: "Sacred Vows Setting",
    category: "WEDDINGS",
    image: "/images/curated/wedding-mandaps.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "elegance-grandeur",
    title: "Palace Courtyard Elegance",
    subtitle: "Destination Wedding Design",
    category: "DESTINATION",
    image: "/images/curated/elegance-grandeur.jpg",
    aspectClass: "aspect-square",
  },
  {
    id: "unique-decor",
    title: "Bespoke Decor & Table Atelier",
    subtitle: "Curated Floral & Candlelight Details",
    category: "CELEBRATIONS",
    image: "/images/curated/unique-decor.jpg",
    aspectClass: "aspect-[3/4]",
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconName: "sparkles" | "palette" | "handshake" | "shield-check";
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Personalised Planning",
    description: "Every celebration is designed around your vision.",
    iconName: "sparkles",
  },
  {
    number: "02",
    title: "Creative Excellence",
    description: "Unique concepts and thoughtfully curated designs.",
    iconName: "palette",
  },
  {
    number: "03",
    title: "Trusted Partnerships",
    description: "Coordination with experienced vendors and professionals.",
    iconName: "handshake",
  },
  {
    number: "04",
    title: "Seamless Execution",
    description: "Careful management from planning to the final moment.",
    iconName: "shield-check",
  },
];

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const STATS_ITEMS: StatItem[] = [
  { value: 100, suffix: "+", label: "Celebrations Planned" },
  { value: 50, suffix: "+", label: "Trusted Partners" },
  { value: 20, suffix: "+", label: "Destinations" },
  { value: 100, suffix: "%", label: "Passion & Dedication" },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  eventType: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Every detail was beautifully planned. Our wedding felt like a dream, and we couldn't have asked for a better team.",
    client: "Aarav & Meera (Sample Client)",
    eventType: "Royal Heritage Wedding",
  },
  {
    id: "t2",
    quote:
      "From the first meeting to the final celebration, everything was handled with such creativity and care.",
    client: "Rohan & Ananya (Sample Client)",
    eventType: "Three-Day Celebration",
  },
  {
    id: "t3",
    quote:
      "Our destination wedding was absolutely magical. The team's attention to detail made everything special.",
    client: "Vikram & Diya (Sample Client)",
    eventType: "Destination Wedding",
  },
];

export const EVENT_TYPES = [
  "Wedding",
  "Destination Wedding",
  "Corporate Event",
  "Birthday",
  "Engagement",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Below ₹5 Lakhs",
  "₹5–10 Lakhs",
  "₹10–25 Lakhs",
  "₹25–50 Lakhs",
  "₹50 Lakhs+",
] as const;
