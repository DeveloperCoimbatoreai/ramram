export const SITE_CONFIG = {
  name: "RAM & RAM INTERIOR AND DESIGNER",
  shortName: "Ram & Ram Interior",
  tagline: "Modular Kitchen & Interior Design",
  phone: "+91 98416 72244",
  phoneHref: "tel:+919841672244",
  email: "ramamurthy3362@gmail.com",
  emailHref: "mailto:ramamurthy3362@gmail.com",
  address:
    "No.111, Green Park Avenue, Kayarambed, Guduvanchery, Pin code: 603202",
  addressLines: [
    "No.111, Green Park Avenue",
    "Kayarambed, Guduvanchery",
    "Pin code: 603202",
  ],
  addressShort: "Guduvanchery, Chennai – 603202",
  mapsUrl:
    "https://www.google.com/maps/search/Green%20Park/@12.8035132,80.07778004,17z?hl=en",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export type ProjectCategory =
  | "All"
  | "Wardrobes & Study"
  | "Living & TV Units"
  | "Pooja Units";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  subtitle: string;
  scope: string;
  image: string;
  objectPosition?: string;
  description: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Wardrobes & Study",
  "Living & TV Units",
  "Pooja Units",
];

const PROJECT_SEEDS: Array<Omit<ProjectItem, "id">> = [
  {
    category: "Wardrobes & Study",
    title: "Royal Navy & Cream Full-Height Wardrobe",
    subtitle: "Matte Blue Finish, Gold Handles & Open Display Shelves",
    scope: "Master Bedroom Wardrobe, Loft & Side Storage",
    image: "/images/projects/wardrobe-8.jpg",
    description:
      "Full-height matte navy blue wardrobe paired with cream loft cabinets, brushed gold handles, and a built-in corner display unit with drawers.",
  },
  {
    category: "Wardrobes & Study",
    title: "Olive Green & White Wardrobe with Study Desk",
    subtitle: "Dual-Tone Laminate & Floating Study Unit",
    scope: "Bedroom Wardrobe, Loft Covering & Study",
    image: "/images/projects/wardrobe-2.jpg",
    description:
      "Clean two-tone olive green and crisp white cabinetry integrated with a floating study desk and open overhead book niches.",
  },
  {
    category: "Wardrobes & Study",
    title: "Chevron White & Grey Wardrobe with Loft",
    subtitle: "Geometric Groove Detailing & Window Bay Cabinet",
    scope: "4-Door Wardrobe, Loft Covering & Window Storage",
    image: "/images/projects/wardrobe-1.jpg",
    description:
      "Sleek white hinged wardrobe with chevron groove lines, alternating grey-and-white loft shutters, and custom under-window cabinetry.",
  },
  {
    category: "Living & TV Units",
    title: "Illuminated CNC Jali & Display Partition Arch",
    subtitle: "Backlit Leaf Cutwork, Fluted Wood & Curio Niches",
    scope: "Living-Dining Partition & Custom Lighting",
    image: "/images/projects/partition-arch.jpg",
    description:
      "Architectural living-to-dining partition arch combining backlit CNC leaf jali panels, fluted wood bases, and warm-lit display niches.",
  },
  {
    category: "Wardrobes & Study",
    title: "Teal & White Wardrobe with Integrated Study",
    subtitle: "Color-Blocked Shutters & Overhead Book Cabinets",
    scope: "Bedroom Wardrobe & Compact Study Station",
    image: "/images/projects/wardrobe-3.jpg",
    description:
      "Vibrant teal and white color-blocked wardrobe paired with a matching study desk, pinboard nook, and overhead storage boxes.",
  },
  {
    category: "Wardrobes & Study",
    title: "Sky Blue & White Study-Wardrobe Wall",
    subtitle: "Long Brass Handles & Full-Width Loft",
    scope: "Bedroom Storage, Study Desk & Loft Covering",
    image: "/images/projects/wardrobe-4.jpg",
    description:
      "Space-efficient bedroom wall combining a tall white-and-blue wardrobe, overhead loft storage, bookshelf, and dedicated workstation.",
  },
  {
    category: "Pooja Units",
    title: "Teak & White CNC Ganesha Pooja Door",
    subtitle: "Traditional Bell & Lotus Cutwork on Teak Frame",
    scope: "Custom Pooja Room Double Door",
    image: "/images/projects/pooja-1.jpg",
    description:
      "Double-leaf pooja room door framed in rich teakwood with crisp white CNC-cut Ganesha, hanging bells, and lotus motifs.",
  },
  {
    category: "Wardrobes & Study",
    title: "Glossy Aqua & White Wardrobe with Study",
    subtitle: "Curved Glass Corner Shelf & High-Gloss Finish",
    scope: "Modular Wardrobe & Built-In Study Table",
    image: "/images/projects/wardrobe-5.jpg",
    description:
      "High-gloss aqua and white modular wardrobe featuring a curved glass display corner and a spacious integrated study desk.",
  },
  {
    category: "Wardrobes & Study",
    title: "Mustard Yellow & White Wardrobe & Desk",
    subtitle: "Bright Dual-Tone Laminate & Open Shelving",
    scope: "Bedroom Wardrobe, Loft & Study Unit",
    image: "/images/projects/wardrobe-6.jpg",
    description:
      "Cheerful mustard yellow and white wardrobe wall with full-height loft cabinets and an open-shelf study desk.",
  },
  {
    category: "Living & TV Units",
    title: "Fluted Teakwood Floating TV Unit",
    subtitle: "Vertical Timber Slats, Tall Shelving & Drawers",
    scope: "Living Room TV Wall & Storage Console",
    image: "/images/projects/tv-unit-teak.jpg",
    description:
      "Warm teakwood entertainment wall featuring vertical fluted paneling, a floating multi-drawer console, and a vertical side display tower.",
  },
  {
    category: "Wardrobes & Study",
    title: "Pastel Blue & Blush Wardrobe with Mirror",
    subtitle: "Full-Length Dresser Mirror & Curved Corner Unit",
    scope: "Kids / Shared Bedroom Wardrobe & Loft",
    image: "/images/projects/wardrobe-7.jpg",
    description:
      "Glossy pastel blue and blush pink wardrobe featuring a built-in full-length mirror, lower drawers, loft cabinets, and curved open shelves.",
  },
  {
    category: "Pooja Units",
    title: "Classic Gopuram Rosewood Pooja Mandir",
    subtitle: "Brass Bells, Kalash Finials & Etched Glass",
    scope: "Traditional Indian Pooja Mandir Unit",
    image: "/images/projects/pooja-6.jpg",
    description:
      "Rich rosewood-finish pooja mandir topped with a stepped gopuram and brass kalash finials, hanging bells, and etched Ganesha glass doors.",
  },
  {
    category: "Pooja Units",
    title: "Grey & Mustard CNC Om Swastik Pooja Unit",
    subtitle: "Contemporary Two-Tone Pooja Cabinet with Drawers",
    scope: "Compact Apartment Pooja Unit",
    image: "/images/projects/pooja-2.jpg",
    description:
      "Modern matte grey and mustard pooja cabinet with CNC-cut Ganesha, Om, and Swastik detailing and convenient lower drawers.",
  },
  {
    category: "Living & TV Units",
    title: "Glossy Ivory & Fluted Grey TV Console",
    subtitle: "Gold-Trimmed Drawers & Full-Height Display Column",
    scope: "Contemporary TV Unit & Wall Panelling",
    image: "/images/projects/tv-unit-ivory.jpg",
    description:
      "High-gloss ivory TV backdrop framed by grey fluted panels, a tall side shelving unit, and floating drawers with gold accents.",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECT_SEEDS.map(
  (item, idx) => ({
    id: `project-${idx + 1}`,
    ...item,
  })
);

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Complete Interior Design",
    summary:
      "End-to-end architectural interior design from initial spatial concept through material curation, execution, and final styling.",
    deliverables: "Concept, 3D Visualization, Millwork & Turnkey Delivery",
  },
  {
    number: "02",
    title: "Residential Interior Design",
    summary:
      "Tailored living environments for apartments, villas, and independent homes designed around comfort, proportion, and daily rituals.",
    deliverables: "Living, Dining, Bedrooms, Pooja Room & Wardrobes",
  },
  {
    number: "03",
    title: "Commercial Interior Design",
    summary:
      "Distinctive commercial, retail, and hospitality spaces that elevate brand presence while optimizing circulation and durability.",
    deliverables: "Brand Spatial Strategy, Reception, Lounges & Detailing",
  },
  {
    number: "04",
    title: "Modular Kitchen & WPC Kitchen",
    summary:
      "Precision-engineered modular and waterproof WPC kitchens combining ergonomic work triangles, anti-termite wood, and 20 years of expertise.",
    deliverables: "Layout Engineering, WPC Cabinetry, Loft Covering & Lighting",
  },
  {
    number: "05",
    title: "Space Planning",
    summary:
      "Intelligent spatial layouts that maximize natural light, movement flow, storage efficiency, and structural harmony.",
    deliverables: "2D Architectural Plans, Zoning & Circulation Studies",
  },
  {
    number: "06",
    title: "Wardrobes, Loft Covering & WPC Doors",
    summary:
      "Floor-to-ceiling wardrobes, seamless loft coverings, study units, and termite-resistant WPC doors crafted to your exact dimensions.",
    deliverables: "Sliding & Hinged Wardrobes, Loft Storage & WPC Doors",
  },
  {
    number: "07",
    title: "False Ceiling & Lighting Design",
    summary:
      "Layered gypsum false ceilings and architectural lighting schemes crafted to sculpt surfaces and enhance mood.",
    deliverables: "Gypsum False Ceiling, Cove Lighting & Accent Fixtures",
  },
  {
    number: "08",
    title: "Pooja Room & Custom Interior Solutions",
    summary:
      "Bespoke carved teakwood pooja rooms, CNC jali panels, and made-to-measure interior joinery crafted for modern Indian homes.",
    deliverables: "Custom Pooja Units, Teak Jali & Bespoke Millwork",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Understanding your lifestyle, spatial aspirations, functional needs, and site conditions through an in-depth discovery session.",
  },
  {
    number: "02",
    title: "Concept & Planning",
    description:
      "Establishing spatial zoning, circulation flow, architectural mood boards, and a cohesive material direction.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "Translating the concept into detailed drawings, 3D perspectives, modular kitchen specifications, and lighting layouts.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Precision fabrication, site supervision, carpentry, and finishing managed with strict attention to alignment and quality.",
  },
  {
    number: "05",
    title: "Final Handover",
    description:
      "Comprehensive quality inspection, final styling, and seamless handover backed by 20 years of proven craftsmanship.",
  },
];
