// Shared HiHQ constants and data
export const HEADER_LOGO_LIGHT = "/logos/hihq-logo-dark.png"; // dark ink wordmark on light bg
export const HEADER_LOGO_DARK = "/logos/hihq-logo-horizontal-light.png"; // light wordmark on dark bg
export const FOOTER_LOGO_LIGHT = "/logos/hihq-logo-light.png"; // square mark, used on dark footer
export const FOOTER_LOGO_DARK = "/logos/hihq-logo-light.png"; // same in dark mode
export const HEADER_LOGO = HEADER_LOGO_LIGHT;
export const FOOTER_LOGO = FOOTER_LOGO_LIGHT;
export const MASCOT_VIDEO =
  "https://customer-assets.emergentagent.com/job_3ae63c67-c02f-43b3-a59e-a70af245e373/artifacts/xh3pygew_WhatsApp%20Video%202026-05-18%20at%2018.28.20.mp4";

export const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "List Your Business", href: "/list-business" },
];

// Active vendors (mirrors live hihq.co.za)
export const VENDORS = [
  {
    slug: "bitworx-pest-control",
    name: "Bitworx Pest Control",
    category: "Pest Control",
    tagline: "Your Pest-Free Home Starts Here.",
    rating: 5.0,
    reviews: 1,
    area: "Centurion & Pretoria",
    description:
      "Professional pest management and eradication services for your home. Bitworx delivers safe, residue-aware treatments and ongoing protection plans tailored for Gauteng households.",
    services: ["General Pest Treatments", "Termite Eradication", "Rodent Control", "Fumigation"],
    photo: "https://plus.unsplash.com/premium_photo-1682126097276-57e5d1d3f812?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "centurion-palm-trimmers",
    name: "Centurion Palm Trimmers",
    category: "Palm Trimming",
    tagline: "We Keep Centurion's Palms Beautiful.",
    rating: 5.0,
    reviews: 10,
    area: "Centurion & Pretoria",
    description:
      "Specialised palm tree maintenance and trimming by experienced arborists. Safe equipment, clean cleanup, and complex-grade reliability.",
    services: ["Palm Tree Trimming", "Palm Removal", "Frond Disposal", "Estate Maintenance Contracts"],
    photo: "https://images.unsplash.com/photo-1717964291724-9fa92f4a6fb8?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "centurion-tree-fellers",
    name: "Centurion Tree Fellers",
    category: "Tree Felling",
    tagline: "We Keep Centurion's Trees Beautiful.",
    rating: 5.0,
    reviews: 10,
    area: "Centurion & Pretoria",
    description:
      "Safe and professional tree removal by licensed operators with proper equipment. Insured, neat, and on time — from a single branch to a full property clearance.",
    services: ["Tree Felling", "Stump Removal", "Branch Pruning", "Storm Damage Clearance"],
    photo: "https://images.unsplash.com/photo-1754527914275-dd96e98a65b7?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "cqf-projects-general-maintenance",
    name: "CQF Projects",
    category: "New Builds",
    tagline: "New Builds, Built Right First Time.",
    rating: 5.0,
    reviews: 1,
    area: "Pretoria, Centurion & Johannesburg",
    description:
      "New residential and commercial builds managed from foundation to finishing. Transparent pricing, NHBRC compliance, and a single point of accountability.",
    services: ["Residential New Builds", "Commercial Construction", "Project Management", "Architectural Liaison"],
    photo: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "cqf-projects",
    name: "CQF Projects",
    category: "Extensions & Revamps",
    tagline: "Extensions & Revamps Built to Last.",
    rating: 5.0,
    reviews: 1,
    area: "Pretoria, Centurion & Johannesburg",
    description:
      "Home extensions, kitchen and bathroom revamps, and structural alterations by experienced builders. Clean sites, considered finishes, and on-spec delivery.",
    services: ["Home Extensions", "Kitchen Revamps", "Bathroom Revamps", "Structural Alterations"],
    photo: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "healthworks-water-construction",
    name: "Health Works Water & Construction",
    category: "General Maintenance",
    tagline: "Your Property Is Our Priority. Built Better, Fixed Right.",
    rating: 5.0,
    reviews: 2,
    area: "Gauteng, Centurion & surrounding areas",
    description:
      "Repairs, tiling, paving, concrete, plumbing, and more. Big or small, handled with care from start to finish by a multidisciplinary maintenance team.",
    services: ["General Repairs", "Tiling", "Paving & Concrete", "Plumbing Repairs"],
    photo: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=1200&q=70",
  },
  {
    slug: "sa-pure-water",
    name: "SA Pure Water",
    category: "Water Purification",
    tagline: "We Treat Any Water, Anytime, Anywhere.",
    rating: 5.0,
    reviews: 4,
    area: "Gauteng, Centurion & nationwide",
    description:
      "Complete water treatment solutions for borehole, municipal, industrial and backup water systems. Independent testing, tailored installations, and ongoing maintenance.",
    services: ["Borehole Treatment", "Municipal Filtration", "Industrial Systems", "Backup Water Solutions"],
    photo: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=70",
  },
];

// "Coming soon" trades (mirrors live hihq.co.za)
export const COMING_SOON_SERVICES = [
  { slug: "irrigation", name: "Irrigation Systems", short: "irrigation specialist" },
  { slug: "tiling", name: "Tiling", short: "tiling specialist" },
  { slug: "painting", name: "Painting Services", short: "painting contractor" },
  { slug: "plumbing", name: "Plumbing Services", short: "plumber" },
  { slug: "water-filters", name: "Water Filters", short: "water filtration specialist" },
  { slug: "security", name: "Security", short: "home security specialist" },
  { slug: "leak-detection", name: "Leak Detection & Pipe Spray", short: "leak detection specialist" },
  { slug: "swimming-pools", name: "Swimming Pools", short: "pool specialist" },
  { slug: "glass-aluminium", name: "Glass & Aluminium", short: "glass and aluminium contractor" },
  { slug: "solar", name: "Solar", short: "solar installation specialist" },
  { slug: "electrician", name: "Electrician", short: "electrician" },
  { slug: "seamless-gutters", name: "Seamless Gutters", short: "gutter specialist" },
  { slug: "carpenter", name: "Carpenter", short: "carpenter" },
  { slug: "carpets", name: "Carpets", short: "carpet specialist" },
  { slug: "drum-service", name: "Drum Service", short: "drum and waste collection service" },
  { slug: "aircon", name: "Aircon", short: "air conditioning specialist" },
  { slug: "paving", name: "Paving", short: "paving contractor" },
  { slug: "fiber", name: "Fiber", short: "fibre internet installer" },
  { slug: "cleaning", name: "Cleaning", short: "cleaning service" },
  { slug: "garden-service", name: "Garden Service", short: "garden maintenance specialist" },
  { slug: "gas-installation", name: "Gas Installation", short: "gas installation specialist" },
  { slug: "thatch", name: "Thatch", short: "thatch roofing specialist" },
  { slug: "canvas", name: "Canvas", short: "canvas awning and blind specialist" },
  { slug: "carports-shadeports", name: "Carports & Shadeports", short: "carport and shadeport installer" },
];

export const CONTACT = {
  phone: "+27 82 262 9464",
  phoneHref: "tel:+27822629464",
  email: "hennomuller@gmail.com",
  emailHref: "mailto:hennomuller@gmail.com",
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { day: "Saturday", time: "9:00 AM – 1:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  areas: ["Centurion", "Pretoria", "Midrand", "Fourways", "Sandton", "Randburg", "Edenvale", "Germiston"],
};
