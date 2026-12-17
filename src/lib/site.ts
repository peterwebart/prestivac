export type NavItem = {
  label: string;
  href: string;
  /** Has a real dropdown menu on desktop (content lives in nav-menus). */
  hasMenu?: boolean;
  /** Shown only in the mobile menu; desktop covers it with the CTA button. */
  mobileOnly?: boolean;
};

const navItems: NavItem[] = [
  { label: "Solutions", href: "/#solutions", hasMenu: true },
  { label: "Products", href: "/products", hasMenu: true },
  { label: "Applications", href: "/applications", hasMenu: true },
  { label: "Industries", href: "/industries", hasMenu: true },
  { label: "Materials", href: "/materials", hasMenu: true },
  { label: "Compliance", href: "/hazardous-locations", hasMenu: true },
  { label: "Resources", href: "/resources", hasMenu: true },
  { label: "About", href: "/about" },
  { label: "Get a Quote", href: "/get-a-quote", mobileOnly: true },
  { label: "Contact", href: "/contact", mobileOnly: true },
];

export const site = {
  name: "PrestiVac",
  legalName: "PrestiVac Inc.",
  /** Bare domain, used to build the default Resend sending address. */
  domain: "prestivac.com",
  /** Long-form positioning line — used in metadata and marketing copy. */
  tagline: "Manufacturer of Certified Vacuum Cleaners for Combustible Dusts & Flammable Liquids",
  /** Short descriptor for the header lockup, where width is at a premium. */
  lockupTagline: "Explosion Proof Vacuum Manufacturer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prestivac.com",
  title: "Explosion Proof Industrial Vacuum Manufacturer",
  /** Default social share image (layout and pages that set their own openGraph). */
  ogImage: {
    url: "/images/og.jpg",
    width: 1200,
    height: 630,
    alt: "PrestiVac explosion-proof industrial vacuum systems in a manufacturing facility",
  },
  description:
    "Manufacturer of UL 1203 certified explosion-proof and dust-ignition-proof industrial vacuums for combustible dust and flammable liquids. Made in the USA.",
  /** Confirmed public contact details for PrestiVac Inc. */
  email: "info@prestivac.com",
  /**
   * Where form submissions are DELIVERED. Deliberately separate from `email`,
   * which is the address displayed publicly in the footer, on the contact page and
   * in schema. Changing one should not silently change the other.
   *
   * Single inbox by design: PrestiVac forwards from here to whoever needs a copy,
   * so routing is managed in the mailbox rather than in this codebase. Do not add
   * recipients here — add a forwarding rule in Gmail instead.
   *
   * Overridable at runtime by RESEND_TO for Resend delivery.
   */
  formsEmail: "prestivac@gmail.com",
  phone: "1-888-338-0708",
  phoneHref: "tel:+18883380708",
  address: {
    street: "8 The Green, Ste E",
    city: "Dover",
    state: "DE",
    zip: "19901",
    country: "USA",
    full: "8 The Green, Ste E, Dover, DE 19901 USA",
  },
  nav: navItems,
};
