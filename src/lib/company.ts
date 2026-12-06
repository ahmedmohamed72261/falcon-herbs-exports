import type { NavItem } from "@/types/navigation.types";

export const COMPANY_INFO = {
  name: "Falcon Herbs",
  tagline: "Nature's Goodness, Our Priority",
  website: "www.falconherbseg.com",
  email: "info@falconherbseg.com",
  phone: "+20 10 70228471",
  address: "Industrial Zone B4, 10th of Ramadan City, Egypt",
  farmLocation: "Fayoum & Nile Delta Organic Farms, Egypt",
  hours: "Sun - Thu 9:00 - 17:00 EET",
  foundedYear: 1998,
  announcement: "That's right, we export 100% pure organic herbs, spices & seeds",
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About Falcon Herbs", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Export & Traceability", href: "/export" },
      { label: "Quality & Certificates", href: "/certificates" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Herbs, Spices & Seeds", href: "/products" },
      { label: "Export Catalog & Harvest", href: "/catalog" },
      { label: "Herbs", href: "/products?category=herbs" },
      { label: "Spices", href: "/products?category=spices" },
      { label: "Seeds", href: "/products?category=seeds" },
      { label: "Dried Flowers", href: "/products?category=dried-flowers" },
      { label: "Botanicals & Legumes", href: "/products?category=botanicals" },
    ],
  },
  { label: "Export", href: "/export" },
  { label: "Services", href: "/services" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blog", href: "/blog" },
];
