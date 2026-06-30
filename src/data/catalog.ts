import type { Category, Brand, Product, Banner, Offer, Order, Address, Notification, Review } from "./types";

export const categories: Category[] = [
  { slug: "computing", name: "Laptops & PCs", description: "Pro laptops, desktops & workstations", productCount: 184, hue: 220, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop" },
  { slug: "audio", name: "Headphones & Speakers", description: "Cans, earbuds & studio monitors", productCount: 142, hue: 280, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop" },
  { slug: "wearables", name: "Smartwatches", description: "Smartwatches & health trackers", productCount: 96, hue: 160, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop" },
  { slug: "cameras", name: "Cameras & Lenses", description: "Mirrorless, lenses & imaging gear", productCount: 78, hue: 30, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&auto=format&fit=crop" },
  { slug: "storage", name: "Drives & Memory", description: "SSDs, NAS & expansion", productCount: 64, hue: 250, image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=600&auto=format&fit=crop" },
  { slug: "peripherals", name: "Desk Setup", description: "Keyboards, mice & monitors", productCount: 211, hue: 200, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop" },
  { slug: "smart-home", name: "Smart Home", description: "Hubs, lighting & sensors", productCount: 88, hue: 140, image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop" },
  { slug: "mobile", name: "Phones & Tablets", description: "Phones, tablets & chargers", productCount: 156, hue: 340, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop" },
  { slug: "fashion", name: "Fashion & Apparel", description: "Clothing, footwear & bags", productCount: 312, hue: 10, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop" },
  { slug: "home-living", name: "Home & Living", description: "Decor, lighting & objects", productCount: 198, hue: 60, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop" },
];

export const brands: Brand[] = [
  { slug: "keychron", name: "Keychron", tagline: "Mechanical keyboards reimagined", productCount: 24, hue: 220 },
  { slug: "vera-tech", name: "Vera Tech", tagline: "Wearable precision", productCount: 18, hue: 160 },
  { slug: "optic", name: "Optic", tagline: "Imaging without compromise", productCount: 32, hue: 30 },
  { slug: "nexus", name: "Nexus Storage", tagline: "Speed engineered", productCount: 14, hue: 250 },
  { slug: "sonic", name: "Sonic Audio", tagline: "Sound first", productCount: 28, hue: 280 },
  { slug: "obsidian", name: "Obsidian", tagline: "Workspace systems", productCount: 9, hue: 0 },
  { slug: "lumen", name: "Lumen", tagline: "Light & space", productCount: 22, hue: 60 },
  { slug: "atlas", name: "Atlas Mobile", tagline: "Connected everywhere", productCount: 41, hue: 340 },
  { slug: "northwind", name: "Northwind", tagline: "Outdoor essentials", productCount: 36, hue: 200 },
  { slug: "stratus", name: "Stratus", tagline: "Performance footwear", productCount: 27, hue: 10 },
  { slug: "kindred", name: "Kindred", tagline: "Considered objects", productCount: 19, hue: 40 },
  { slug: "monolith", name: "Monolith", tagline: "Premium tech", productCount: 33, hue: 270 },
];

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&auto=format&fit=crop&q=80`;

const COMMON_FAQS = [
  { q: "Is this covered by warranty?", a: "Yes. Every order includes the manufacturer warranty plus AXON's 30-day satisfaction guarantee." },
  { q: "How fast does it ship?", a: "Standard orders ship within 24 hours. Express orders placed before 2pm ship same day." },
  { q: "Can I return it if I change my mind?", a: "Absolutely — free returns within 30 days, no restocking fees, no questions asked." },
];

const mk = (p: Partial<Product> & Pick<Product, "slug" | "name" | "brand" | "category" | "price" | "hue">): Product => ({
  rating: 4.5,
  reviewCount: 120,
  stock: 24,
  seller: "AXON Marketplace",
  delivery: "Free delivery by Thu",
  description:
    "Crafted with precision-grade materials and engineered for the demands of modern professional workflows. Backed by a comprehensive warranty and our seven-day return guarantee.",
  highlights: ["Premium build quality", "Industry-leading warranty", "Carbon-neutral shipping"],
  specs: [
    { label: "Warranty", value: "2 Year Limited" },
    { label: "In the box", value: "Device, USB-C cable, manual" },
    { label: "Weight", value: "1.2 kg" },
  ],
  tags: [],
  returnPolicy: "Free 30-day returns. Items must be in original condition with all packaging.",
  warranty: "2-year manufacturer warranty included. Extended coverage available at checkout.",
  faqs: COMMON_FAQS,
  ...p,
});

export const products: Product[] = [
  // Computing
  mk({
    slug: "axon-pro-x1-laptop", name: "AXON Pro Series X1 Laptop", brand: "monolith", category: "computing",
    price: 2199, originalPrice: 2499, rating: 4.8, reviewCount: 412, badge: "New", hue: 230,
    tags: ["trending", "new", "top-rated"],
    highlights: ["M-series 16-core CPU", "120Hz OLED display", "22hr battery life", "Liquid-metal cooling"],
    colors: [{ name: "Space Black", hex: "#1a1a1a" }, { name: "Silver", hex: "#d4d4d8" }],
    images: [u("1496181133206-80ce9b88a853"), u("1517336714731-489689fd1ca8"), u("1541807084-5c52b6b3adef"), u("1593642632559-0c6d3fc62b89")],
    specs: [
      { label: "Processor", value: "M-Pro 16-core" },
      { label: "Display", value: "15.6\" 120Hz OLED" },
      { label: "Memory", value: "32GB unified" },
      { label: "Storage", value: "1TB NVMe SSD" },
      { label: "Battery", value: "Up to 22 hours" },
      { label: "Warranty", value: "2 Year Limited" },
    ],
  }),
  mk({
    slug: "obsidian-desk-pro", name: "Obsidian Desk Pro Workstation", brand: "obsidian", category: "home-living",
    price: 1299, originalPrice: 1499, rating: 4.9, reviewCount: 87, badge: "Exclusive", hue: 0,
    tags: ["new", "top-rated"],
    highlights: ["Carbon fiber surface", "Integrated cable management", "10 year warranty"],
    images: [u("1593642702821-c8da6771f0c6"), u("1518770660439-4636190af475"), u("1542435503-956c469947f6")],
  }),
  mk({
    slug: "monolith-studio-mini", name: "Monolith Studio Mini Desktop", brand: "monolith", category: "computing",
    price: 999, rating: 4.7, reviewCount: 234, hue: 240, tags: ["trending"],
    highlights: ["Compact form factor", "Whisper-quiet thermals", "Studio-grade GPU"],
    images: [u("1593640408182-31c70c8268f5"), u("1587202372634-32705e3bf49c"), u("1547082299-de196ea013d6")],
  }),

  // Audio
  mk({
    slug: "sonic-h1-headphones", name: "Sonic H1 Wireless Headphones", brand: "sonic", category: "audio",
    price: 349, originalPrice: 449, rating: 4.7, reviewCount: 1284, badge: "Best Seller", hue: 280,
    tags: ["trending", "flash-sale", "top-rated"],
    highlights: ["Active noise cancellation", "40hr battery", "Studio-grade drivers", "Adaptive EQ"],
    colors: [{ name: "Matte Black", hex: "#0a0a0a" }, { name: "Stone", hex: "#a8a29e" }, { name: "Navy", hex: "#1e3a8a" }],
    images: [u("1583394838336-acd977736f90"), u("1545127398-14699f92334b"), u("1546435770-a3e426bf472b"), u("1484704849700-f032a568e944")],
    specs: [
      { label: "Driver", value: "40mm titanium" },
      { label: "ANC", value: "Adaptive, 3 modes" },
      { label: "Battery", value: "40hr (ANC on)" },
      { label: "Bluetooth", value: "5.3, multipoint" },
      { label: "Weight", value: "248g" },
    ],
  }),
  mk({
    slug: "sonic-buds-air", name: "Sonic Buds Air Pro", brand: "sonic", category: "audio",
    price: 189, originalPrice: 229, rating: 4.6, reviewCount: 892, badge: "Hot Deal", hue: 290,
    tags: ["flash-sale", "trending"],
    images: [u("1606220588913-b3aacb4d2f46"), u("1572569511254-d8f925fe2cbb"), u("1590658268037-6bf12165a8df")],
  }),
  mk({
    slug: "sonic-monitor-3", name: "Sonic Monitor 3 Studio Speakers", brand: "sonic", category: "audio",
    price: 699, rating: 4.8, reviewCount: 156, hue: 270, tags: ["top-rated"],
    images: [u("1545454675-3531b543be5d"), u("1558379850-4f338ee64c8a"), u("1612444530582-fc66183b16f7")],
  }),

  // Wearables
  mk({
    slug: "horizon-watch-v4", name: "Vera Horizon Watch v4", brand: "vera-tech", category: "wearables",
    price: 349, originalPrice: 419, rating: 4.6, reviewCount: 542, badge: "New", hue: 160,
    tags: ["new", "trending"],
    highlights: ["Always-on AMOLED", "7-day battery", "ECG + SpO2", "Sapphire crystal"],
    colors: [{ name: "Graphite", hex: "#3f3f46" }, { name: "Rose Gold", hex: "#e8b08a" }],
    images: [u("1579586337278-3befd40fd17a"), u("1546868871-7041f2a55e12"), u("1523275335684-37898b6baf30"), u("1508685096489-7aacd43bd3b1")],
  }),
  mk({
    slug: "vera-pulse-band", name: "Vera Pulse Fitness Band", brand: "vera-tech", category: "wearables",
    price: 99, originalPrice: 129, rating: 4.4, reviewCount: 1240, hue: 170, tags: ["flash-sale"],
    images: [u("1557438159-51eec7a6c9e8"), u("1576243345690-4e4b79b63288"), u("1510017098667-27dfc7150acb")],
  }),

  // Cameras
  mk({
    slug: "optic-z9-mirrorless", name: "Optic Z9 Mirrorless System", brand: "optic", category: "cameras",
    price: 2499, rating: 4.9, reviewCount: 198, badge: "Exclusive", hue: 30, tags: ["top-rated", "new"],
    highlights: ["45MP full-frame sensor", "8K video", "Weather sealed", "5-axis stabilization"],
    images: [u("1502920917128-1aa500764cbd"), u("1606983340075-e25c6c89e3d8"), u("1516035069371-29a1b244cc32"), u("1567450475934-cba49363f97c")],
    specs: [
      { label: "Sensor", value: "45MP full-frame CMOS" },
      { label: "Video", value: "8K30 / 4K120" },
      { label: "ISO range", value: "64–25,600" },
      { label: "Stabilization", value: "5-axis IBIS" },
      { label: "Body", value: "Weather-sealed magnesium" },
    ],
  }),
  mk({
    slug: "optic-prime-50mm", name: "Optic Prime 50mm f/1.2", brand: "optic", category: "cameras",
    price: 1199, rating: 4.8, reviewCount: 312, hue: 35, tags: ["top-rated"],
    images: [u("1606986628253-49a8723d9cef"), u("1617812215290-71b34cd34dba"), u("1495707902641-75cac588d2e9")],
  }),
  mk({
    slug: "optic-pocket-x", name: "Optic Pocket X Compact", brand: "optic", category: "cameras",
    price: 799, originalPrice: 899, rating: 4.5, reviewCount: 87, hue: 25, tags: ["new"],
    images: [u("1516035069371-29a1b244cc32"), u("1542038784456-1ea8e935640e"), u("1581591524425-c7e0978865fc")],
  }),

  // Storage
  mk({
    slug: "nexus-tb4-ssd-2tb", name: "Nexus Thunderbolt 4 SSD 2TB", brand: "nexus", category: "storage",
    price: 199, originalPrice: 249, rating: 4.7, reviewCount: 678, badge: "Best Seller", hue: 250,
    tags: ["trending", "flash-sale"],
    images: [u("1597872200969-2b65d56bd16b"), u("1531492746076-161ca9bcad58"), u("1625842268584-8f3296236761")],
  }),
  mk({
    slug: "nexus-vault-nas", name: "Nexus Vault NAS 8-Bay", brand: "nexus", category: "storage",
    price: 1499, rating: 4.6, reviewCount: 124, hue: 260,
    images: [u("1551703599-6b3e8379aa8d"), u("1558494949-ef010cbdcc31"), u("1542903660-eedba2cda473")],
  }),

  // Peripherals
  mk({
    slug: "keychron-pro-tkl", name: "Keychron Pro TKL Mechanical Keyboard", brand: "keychron", category: "peripherals",
    price: 189, originalPrice: 220, rating: 4.8, reviewCount: 2104, badge: "Best Seller", hue: 220,
    tags: ["trending", "top-rated"],
    highlights: ["Hot-swappable switches", "Aluminum frame", "Per-key RGB", "QMK / VIA support"],
    colors: [{ name: "Black", hex: "#0a0a0a" }, { name: "Carbon", hex: "#3f3f46" }],
    images: [u("1587829741301-dc798b83add3"), u("1595044426077-d36d9236d54a"), u("1561112078-7d24e04c3407"), u("1618384887929-16ec33fab9ef")],
  }),
  mk({
    slug: "keychron-q1-max", name: "Keychron Q1 Max Wireless", brand: "keychron", category: "peripherals",
    price: 269, rating: 4.9, reviewCount: 543, badge: "New", hue: 215, tags: ["new", "top-rated"],
    images: [u("1595044426077-d36d9236d54a"), u("1601445638532-3c6f6c3aa1d6"), u("1541140532154-b024d705b90a")],
  }),
  mk({
    slug: "monolith-4k-monitor", name: "Monolith 32-inch 4K Studio Monitor", brand: "monolith", category: "peripherals",
    price: 899, originalPrice: 1099, rating: 4.7, reviewCount: 287, hue: 235, tags: ["flash-sale"],
    images: [u("1527443224154-c4a3942d3acf"), u("1547082299-de196ea013d6"), u("1593640495253-23196b27a87f")],
  }),
  mk({
    slug: "axon-pointer-pro", name: "AXON Pointer Pro Wireless Mouse", brand: "monolith", category: "peripherals",
    price: 119, rating: 4.5, reviewCount: 412, hue: 245,
    images: [u("1527814050087-3793815479db"), u("1615663245857-ac93bb7c39e7"), u("1629429407756-446d68bc6432")],
  }),

  // Smart Home
  mk({
    slug: "lumen-hub-3", name: "Lumen Hub 3 Smart Home Controller", brand: "lumen", category: "smart-home",
    price: 199, rating: 4.6, reviewCount: 234, hue: 140, tags: ["new"],
    images: [u("1558002038-1055907df827"), u("1593377201914-3e23e5e93edc"), u("1545259742-b4fd8fea67e4")],
  }),
  mk({
    slug: "lumen-pendant", name: "Lumen Pendant Smart Light", brand: "lumen", category: "smart-home",
    price: 149, rating: 4.7, reviewCount: 178, hue: 60,
    images: [u("1513506003901-1e6a229e2d15"), u("1524634126442-357e0eac3c14"), u("1540932239986-30128078f3c5")],
  }),

  // Mobile
  mk({
    slug: "atlas-edge-pro", name: "Atlas Edge Pro Smartphone", brand: "atlas", category: "mobile",
    price: 1099, originalPrice: 1199, rating: 4.7, reviewCount: 1879, badge: "New", hue: 340,
    tags: ["new", "trending"],
    highlights: ["Titanium frame", "Triple camera system", "Day-long battery", "120Hz LTPO display"],
    colors: [{ name: "Midnight", hex: "#0a0a0a" }, { name: "Ivory", hex: "#fafaf9" }, { name: "Sapphire", hex: "#1e40af" }],
    images: [u("1592750475338-74b7b21085ab"), u("1511707171634-5f897ff02aa9"), u("1574944985070-8f3ebc6b79d2"), u("1556656793-08538906a9f8")],
  }),
  mk({
    slug: "atlas-tablet-air", name: "Atlas Tablet Air 11", brand: "atlas", category: "mobile",
    price: 649, rating: 4.6, reviewCount: 524, hue: 330,
    images: [u("1561154464-82e9adf32764"), u("1542751110-97427bbecf20"), u("1585790050230-5dd28404ccb9")],
  }),

  // Fashion
  mk({
    slug: "stratus-x1-trainer", name: "Stratus X-1 Hybrid Trainer", brand: "stratus", category: "fashion",
    price: 189, originalPrice: 240, rating: 4.6, reviewCount: 432, badge: "Hot Deal", hue: 10,
    tags: ["flash-sale", "trending"],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: [{ name: "Black", hex: "#0a0a0a" }, { name: "Bone", hex: "#e7e5e4" }, { name: "Cobalt", hex: "#1e40af" }],
    images: [u("1542291026-7eec264c27ff"), u("1600185365926-3a2ce3cdb9eb"), u("1595950653106-6c9ebd614d3a"), u("1606107557195-0e29a4b5b4aa")],
  }),
  mk({
    slug: "northwind-shell-jacket", name: "Northwind Shell Jacket", brand: "northwind", category: "fashion",
    price: 349, rating: 4.7, reviewCount: 218, hue: 200, sizes: ["S", "M", "L", "XL"],
    images: [u("1551488831-00ddcb6c6bd3"), u("1591047139829-d91aecb6caea"), u("1539533018447-63fcce2678e3")],
  }),
  mk({
    slug: "kindred-tote", name: "Kindred Canvas Tote", brand: "kindred", category: "fashion",
    price: 129, rating: 4.5, reviewCount: 312, hue: 40,
    images: [u("1544816155-12df9643f363"), u("1590874103328-eac38a683ce7"), u("1601925260368-ae2f83cf8b7f")],
  }),

  // Home & Living
  mk({
    slug: "kindred-ceramic-vase", name: "Kindred Sculptural Vase", brand: "kindred", category: "home-living",
    price: 89, rating: 4.6, reviewCount: 142, hue: 45,
    images: [u("1578500494198-246f612d3b3d"), u("1490312278390-ab64016e0aa9"), u("1602173574767-37ac01994b2a")],
  }),
  mk({
    slug: "lumen-floor-lamp", name: "Lumen Architectural Floor Lamp", brand: "lumen", category: "home-living",
    price: 449, originalPrice: 549, rating: 4.8, reviewCount: 87, badge: "Exclusive", hue: 50,
    tags: ["new", "top-rated"],
    images: [u("1513506003901-1e6a229e2d15"), u("1524634126442-357e0eac3c14"), u("1540932239986-30128078f3c5")],
  }),
];

export const banners: Banner[] = [
  { id: "b1", kicker: "New Arrival", title: "Pro Series X1", subtitle: "Engineered for relentless workflows.", cta: "Shop Laptops & PCs", href: "/category/computing", hue: 230, size: "lg", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1400&auto=format&fit=crop" },
  { id: "b2", kicker: "Audio", title: "Sonic H1", subtitle: "Precision noise cancellation.", cta: "Listen now", href: "/product/sonic-h1-headphones", hue: 280, size: "md", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&auto=format&fit=crop" },
  { id: "b3", kicker: "-40%", title: "Winter Clearance", subtitle: "Limited quantities.", cta: "Shop deals", href: "/deals", hue: 220, size: "sm" },
  { id: "b4", kicker: "Curated", title: "Expert Kits", subtitle: "Built by AXON technicians.", cta: "Explore", href: "/offers", hue: 0, size: "sm" },
];

export const offers: Offer[] = [
  { id: "o1", code: "AXON40", title: "40% off select gear", description: "Applies to flash sale items only.", discount: "40% OFF", expires: "Dec 31" },
  { id: "o2", code: "FREESHIP", title: "Free expedited shipping", description: "On orders over $99.", discount: "FREE SHIPPING", expires: "Dec 31" },
  { id: "o3", code: "AUDIO20", title: "20% off all audio", description: "Headphones, speakers, monitors.", discount: "20% OFF", expires: "Dec 24" },
  { id: "o4", code: "MEMBER10", title: "Member exclusive", description: "Extra 10% off everything.", discount: "10% OFF", expires: "Ongoing" },
];

export const orders: Order[] = [
  {
    id: "AXN-48201",
    date: "2026-06-22",
    status: "Out for Delivery",
    total: 538,
    items: [{ slug: "sonic-h1-headphones", qty: 1 }, { slug: "axon-pointer-pro", qty: 1 }],
    tracking: [
      { step: "Order placed", date: "Jun 22, 9:14 AM", done: true },
      { step: "Processed at warehouse", date: "Jun 22, 4:32 PM", done: true },
      { step: "Shipped", date: "Jun 23, 8:01 AM", done: true },
      { step: "Out for delivery", date: "Jun 28, 7:42 AM", done: true },
      { step: "Delivered", date: "Expected Jun 28", done: false },
    ],
  },
  {
    id: "AXN-47988",
    date: "2026-06-10",
    status: "Delivered",
    total: 189,
    items: [{ slug: "keychron-pro-tkl", qty: 1 }],
  },
  {
    id: "AXN-47312",
    date: "2026-05-28",
    status: "Delivered",
    total: 2499,
    items: [{ slug: "optic-z9-mirrorless", qty: 1 }],
  },
];

export const addresses: Address[] = [
  { id: "a1", label: "Home", name: "Alex Carter", line1: "248 Birch Avenue", line2: "Apt 12B", city: "London", region: "Greater London", postal: "SE1 7TP", country: "United Kingdom", phone: "+44 7700 900245", default: true },
  { id: "a2", label: "Studio", name: "Alex Carter", line1: "14 Hatton Walk", city: "London", region: "Greater London", postal: "EC1N 8UA", country: "United Kingdom", phone: "+44 7700 900245" },
];

export const notifications: Notification[] = [
  { id: "n1", title: "Order shipped", body: "Order AXN-48201 has shipped via DHL Express.", date: "2h ago", type: "order", read: false },
  { id: "n2", title: "Flash sale ends tonight", body: "40% off technical gear ends at midnight.", date: "5h ago", type: "promo", read: false },
  { id: "n3", title: "Review your purchase", body: "Share your thoughts on the Keychron Pro TKL.", date: "1d ago", type: "system", read: true },
  { id: "n4", title: "Reward credited", body: "You earned 240 points from your recent order.", date: "3d ago", type: "system", read: true },
];

export const reviews: Review[] = [
  { id: "r1", author: "Marcus T.", rating: 5, date: "Jun 12, 2026", title: "Exceeds expectations", body: "Build quality is genuinely premium. The carbon fiber finish is more refined in person than the photos suggest.", verified: true, helpful: 42 },
  { id: "r2", author: "Sofia L.", rating: 5, date: "May 28, 2026", title: "Best purchase this year", body: "I've owned three similar products at this price point and nothing compares to this level of detail.", verified: true, helpful: 31 },
  { id: "r3", author: "Theo R.", rating: 4, date: "May 14, 2026", title: "Great, with one note", body: "Quality is fantastic. Shipping took two extra days but support was responsive.", verified: true, helpful: 17 },
  { id: "r4", author: "Naomi K.", rating: 5, date: "May 3, 2026", title: "Worth every dollar", body: "This is the kind of product you keep for a decade. The warranty alone justifies the price.", verified: true, helpful: 28 },
];

export const faqs = [
  { q: "How long does shipping take?", a: "Standard shipping is 3-5 business days. Express is 1-2 business days. International varies by region." },
  { q: "What's the return policy?", a: "Free returns within 30 days, no questions asked. Items must be unused with original packaging." },
  { q: "Do you ship internationally?", a: "We ship to over 80 countries. Duties and taxes are calculated at checkout." },
  { q: "How do I track my order?", a: "You'll receive a tracking link via email once your order ships, and can view live status under My Orders." },
  { q: "Are my payments secure?", a: "All payments are processed through PCI-DSS compliant providers with end-to-end encryption." },
  { q: "Can I cancel my order?", a: "Orders can be cancelled within 1 hour of placement, before they enter the fulfillment queue." },
  { q: "Do you offer warranties?", a: "Most products carry a 2-year manufacturer warranty. Select items include extended coverage up to 10 years." },
  { q: "How does the reward program work?", a: "Earn 1 point per dollar spent. Redeem 100 points for $1 off any future order." },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const productsByBrand = (slug: string) => products.filter((p) => p.brand === slug);
export const productsByTag = (tag: string) => products.filter((p) => p.tags.includes(tag));
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);
