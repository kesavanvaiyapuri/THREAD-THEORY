export type ShirtSize = "XS" | "S" | "M" | "L" | "XL";

export const SHIRT_SIZES: ShirtSize[] = ["XS", "S", "M", "L", "XL"];

export interface ProductTheme {
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
  isDark: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  fabric: string;
  fit: string;
  origin: string;
  description: string;
  details: string[];
  frontImage: string;
  backImage: string;
  lookbookCaption: string;
  aspectRatio: "square" | "portrait";
  theme: ProductTheme;
  featured?: boolean;
}

export const STUDIO_THEME: ProductTheme = {
  name: "Ivory Studio",
  bg: "#F6F3EC",
  surface: "#EDE8DC",
  text: "#161412",
  muted: "#6A645B",
  accent: "#161412",
  border: "rgba(22, 20, 18, 0.12)",
  isDark: false,
};

export const PRODUCTS: Product[] = [
  {
    id: "streetwear",
    slug: "atelier-noir-graphic-tee",
    name: "Atelier Noir Graphic Tee",
    subtitle: "Heavyweight Boxy Streetwear",
    category: "Jersey & Street",
    price: 145,
    fabric: "310 GSM Organic Combed Cotton",
    fit: "Dropped Shoulder, Boxy Fit",
    origin: "Cut & Sewn in Porto",
    description:
      "Knitted from dry-hand 310 GSM organic cotton jersey with a dense 1x1 ribbed crew collar. Screen-printed front and nape emblem in off-white and muted crimson.",
    details: [
      "310 GSM single-jersey combed cotton",
      "High-density ribbed crew neckline",
      "Double-needle sleeve and bottom hems",
      "Water-based soft-hand front & back print",
    ],
    frontImage: "/images/shirts/streetwear-front.png",
    backImage: "/images/shirts/streetwear-back.png",
    lookbookCaption: "Look 01 — Boxy heavyweight jersey styled with wide charcoal wool trousers.",
    aspectRatio: "square",
    theme: {
      name: "Crimson",
      bg: "#2D0B11",
      surface: "#3F121A",
      text: "#F8F2EC",
      muted: "#D9B9B9",
      accent: "#E36464",
      border: "rgba(248, 242, 236, 0.16)",
      isDark: true,
    },
  },
  {
    id: "bowling",
    slug: "classic-embroidered-bowling-shirt",
    name: "Classic Chain-Stitch Bowling Shirt",
    subtitle: "Burgundy Camp-Collar Twill",
    category: "Camp Collar",
    price: 240,
    fabric: "210 GSM Viscose-Cotton Twill",
    fit: "Relaxed Boxy Drape",
    origin: "Embroidered in Milan",
    description:
      "Fluid burgundy twill cut with an open notched camp collar and cream mother-of-pearl buttons. Finished with vintage chain-stitch crest embroidery on chest and back.",
    details: [
      "210 GSM Italian viscose-cotton twill",
      "Two-tone cream & gold chain-stitch embroidery",
      "Genuine cream mother-of-pearl buttons",
      "Straight hem with reinforced side vents",
    ],
    frontImage: "/images/shirts/bowling-front.png",
    backImage: "/images/shirts/bowling-back.png",
    lookbookCaption: "Look 02 — Fluid burgundy twill paired with pleated ecru tailoring.",
    aspectRatio: "square",
    featured: true,
    theme: {
      name: "Wine",
      bg: "#35101C",
      surface: "#491828",
      text: "#F8F0EB",
      muted: "#D8BCC3",
      accent: "#DFAC6D",
      border: "rgba(248, 240, 235, 0.16)",
      isDark: true,
    },
  },
  {
    id: "striped",
    slug: "bengal-stripe-poplin-shirt",
    name: "Bengal Stripe Poplin Shirt",
    subtitle: "Forest Green Yarn-Dyed Cotton",
    category: "Tailored Shirting",
    price: 210,
    fabric: "120/2s Two-Ply Egyptian Cotton Poplin",
    fit: "Tailored Everyday Cut",
    origin: "Woven in Bergamo",
    description:
      "Crisp yarn-dyed Bengal stripes in deep forest green and natural ivory. Built with a structured point collar, pattern-matched chest pocket, and horizontal-striped cuffs.",
    details: [
      "120/2s two-ply long-staple cotton poplin",
      "Pattern-matched chest pocket & split yoke",
      "Locker loop and center box pleat",
      "Curved gusseted shirttail hem",
    ],
    frontImage: "/images/shirts/striped-front.png",
    backImage: "/images/shirts/striped-back.png",
    lookbookCaption: "Look 03 — Crisp Bengal poplin worn relaxed with sand cotton chinos.",
    aspectRatio: "portrait",
    theme: {
      name: "Forest Green",
      bg: "#12271D",
      surface: "#1B382A",
      text: "#F4F3ED",
      muted: "#BED3C4",
      accent: "#8EC09E",
      border: "rgba(244, 243, 237, 0.16)",
      isDark: true,
    },
  },
  {
    id: "linen",
    slug: "riviera-ivory-linen-resort-shirt",
    name: "Riviera Slub Linen Resort Shirt",
    subtitle: "Unbleached European Flax",
    category: "Resort & Linen",
    price: 225,
    fabric: "185 GSM 100% Normandy Linen",
    fit: "Easy Resort Silhouette",
    origin: "Woven in Flanders",
    description:
      "Breathable, sun-washed European flax with natural slub texture and warm ivory tone. Designed with a soft camp collar, coconut-shell buttons, and side-vented hem.",
    details: [
      "185 GSM 100% European flax linen",
      "Enzyme-washed for immediate softness",
      "Carved natural horn & coconut buttons",
      "Single-needle French seams throughout",
    ],
    frontImage: "/images/shirts/linen-front.png",
    backImage: "/images/shirts/linen-back.png",
    lookbookCaption: "Look 04 — Sun-washed ivory linen layered over olive-taupe trousers.",
    aspectRatio: "portrait",
    theme: {
      name: "Sand",
      bg: "#E2D7C3",
      surface: "#D5C7AE",
      text: "#1F1B17",
      muted: "#5E5448",
      accent: "#876942",
      border: "rgba(31, 27, 23, 0.14)",
      isDark: false,
    },
  },
  {
    id: "denim",
    slug: "frontier-embroidered-denim-shirt",
    name: "Frontier Embroidered Denim Shirt",
    subtitle: "Medium-Wash Western Indigo",
    category: "Heritage Denim",
    price: 285,
    fabric: "9.5 oz Japanese Rope-Dyed Denim",
    fit: "Structured Western Cut",
    origin: "Crafted in Okayama",
    description:
      "Stone-washed 9.5 oz indigo denim with authentic twill grain and contrast tobacco stitching. Detailed with pointed western yokes, pearl snaps, and floral chain embroidery.",
    details: [
      "9.5 oz Okayama rope-dyed indigo denim",
      "Symmetrical front & back yoke embroidery",
      "Mother-of-pearl western snap closures",
      "Triple-needle felled side seams",
    ],
    frontImage: "/images/shirts/denim-front.png",
    backImage: "/images/shirts/denim-back.png",
    lookbookCaption: "Look 05 — Vintage-washed indigo western denim with dark wool trousers.",
    aspectRatio: "square",
    theme: {
      name: "Indigo",
      bg: "#152338",
      surface: "#1E314E",
      text: "#F3F5F9",
      muted: "#B5C3D7",
      accent: "#D98C52",
      border: "rgba(243, 245, 249, 0.16)",
      isDark: true,
    },
  },
  {
    id: "floral",
    slug: "kyoto-woodblock-camp-shirt",
    name: "Kyoto Woodblock Camp Shirt",
    subtitle: "Japanese Botanical Rayon-Cotton",
    category: "Camp Collar",
    price: 260,
    fabric: "155 GSM Matte Rayon-Cotton Slub",
    fit: "Fluid Relaxed Cut",
    origin: "Printed in Kyoto",
    description:
      "Archival botanical woodblock motif printed in indigo-navy, sage, and muted terracotta onto an ecru slub ground. Finished with dark horn buttons and a clean camp collar.",
    details: [
      "65% matte Japanese rayon / 35% cotton",
      "12-screen archival botanical woodblock print",
      "Pattern-aligned left chest pocket",
      "Dark carved horn buttons & side vents",
    ],
    frontImage: "/images/shirts/floral-front.png",
    backImage: "/images/shirts/floral-back.png",
    lookbookCaption: "Look 06 — Kyoto botanical camp shirt paired with relaxed navy tailoring.",
    aspectRatio: "portrait",
    theme: {
      name: "Ink & Cream",
      bg: "#171B24",
      surface: "#232937",
      text: "#F5EFE2",
      muted: "#C4BEB2",
      accent: "#CC8C64",
      border: "rgba(245, 239, 226, 0.16)",
      isDark: true,
    },
  },
];

export interface SizeGuideRow {
  size: ShirtSize;
  chest: string;
  shoulder: string;
  length: string;
}

export const SIZE_GUIDE: SizeGuideRow[] = [
  { size: "XS", chest: '39.5" / 100 cm', shoulder: '17.5" / 44.5 cm', length: '27.0" / 68.5 cm' },
  { size: "S", chest: '41.5" / 105 cm', shoulder: '18.2" / 46.2 cm', length: '27.8" / 70.5 cm' },
  { size: "M", chest: '43.5" / 110 cm', shoulder: '19.0" / 48.2 cm', length: '28.5" / 72.5 cm' },
  { size: "L", chest: '46.0" / 117 cm', shoulder: '19.8" / 50.3 cm', length: '29.5" / 75.0 cm' },
  { size: "XL", chest: '48.5" / 123 cm', shoulder: '20.6" / 52.3 cm', length: '30.5" / 77.5 cm' },
];

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}
