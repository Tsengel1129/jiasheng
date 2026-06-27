/* ------------------------------------------------------------------ *
 *  Single source of truth for ALL copy (ZH default / EN toggle).      *
 *  Every string is stored as { zh, en } so it is trivial to edit.     *
 *  Images are verified live Unsplash URLs (all return HTTP 200 and    *
 *  were visually matched to their section).                           *
 * ------------------------------------------------------------------ */

export type Lang = "zh" | "en";

/** Localized string pair. */
export type L = { zh: string; en: string };

/** Build a sized Unsplash URL from a photo id. */
export const img = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const PHOTOS = {
  hero: "1538428494232-9c0d8a3ab403", // Shanghai skyline at dusk
  about: "1503899036084-c55cdd92da26", // modern high-rise tower
  segSmartCity: "1480714378408-67cf0d13bc1b", // aerial city grid
  segCoal: "1611273426858-450d8e3c9fce", // power plant / heavy energy
  segAirport: "1542296332-2e4473faf563", // aircraft on apron
  segAI: "1518770660439-4636190af475", // circuit board macro
  segConstruction: "1504307651254-35680f356dfd", // worker on construction site
  segMaterials: "1587293852726-70cdb56c2866", // materials warehouse
  segMining: "1654461339694-128902c5c075", // open-pit mining excavator
  projCity: "1444723121867-7a241cacace9", // illuminated modern skyline at night
  projMine: "1659291457280-fd45ae5a948d", // open-pit mine panorama
  projAirport: "1474302770737-173ee21bab63", // jet on runway at sunset
  projArch: "1523217582562-09d0def993a6", // modern landmark architecture
  stats: "1469474968028-56623f02e42e", // sweeping landscape (scale)
} as const;

/* ----------------------------- Brand ----------------------------- */

export const BRAND = {
  full: {
    zh: "呼伦贝尔市嘉晟国际贸易有限公司",
    en: "Hulunbuir Jiasheng International Trade Co., Ltd.",
  } satisfies L,
  short: { zh: "嘉晟国际", en: "Jiasheng International" } satisfies L,
  monogram: "嘉晟",
};

/* --------------------------- Navigation -------------------------- */

export const NAV: { id: string; label: L }[] = [
  { id: "about", label: { zh: "关于集团", en: "About" } },
  { id: "businesses", label: { zh: "产业板块", en: "Businesses" } },
  { id: "projects", label: { zh: "重点项目", en: "Projects" } },
  { id: "certifications", label: { zh: "资质认证", en: "Certifications" } },
  { id: "contact", label: { zh: "联系我们", en: "Contact" } },
];

/* ------------------------------ Hero ----------------------------- */

export const HERO = {
  kicker: {
    zh: "多元化国际企业集团",
    en: "A Diversified International Group",
  } satisfies L,
  titleA: { zh: "多元产业 · 全球视野", en: "Diversified Industries." } satisfies L,
  titleB: {
    zh: "打造亚洲领先的国际化产业集团",
    en: "Building a leading international group across Asia.",
  } satisfies L,
  subtitle: {
    zh: "嘉晟国际深耕智慧城市、能源贸易、机场建设、人工智能、工程建设、建材与矿业开发等领域，以一体化能力服务亚洲及全球市场。",
    en: "From smart cities and energy to airports, AI, engineering, building materials and mining — Hulunbuir Jiasheng delivers integrated capability across Asia and international markets.",
  } satisfies L,
  ctaPrimary: { zh: "探索产业板块", en: "Explore our businesses" } satisfies L,
  ctaSecondary: { zh: "联系我们", en: "Get in touch" } satisfies L,
  scroll: { zh: "向下滚动", en: "Scroll" } satisfies L,
};

/* ----------------------------- About ----------------------------- */

export const ABOUT = {
  tag: { zh: "关于集团", en: "About the Group" } satisfies L,
  title: {
    zh: "以多元产业能力，连接亚洲与世界",
    en: "Multi-industry capability connecting Asia with the world",
  } satisfies L,
  body: [
    {
      zh: "呼伦贝尔市嘉晟国际贸易有限公司是一家总部位于中国内蒙古的多元化国际企业集团，业务横跨智慧城市、能源、交通基建、人工智能与矿产资源等关键领域。",
      en: "Hulunbuir Jiasheng International Trade Co., Ltd. is a diversified international group headquartered in Inner Mongolia, China, operating across smart cities, energy, transport infrastructure, artificial intelligence and mineral resources.",
    },
    {
      zh: "依托中蒙俄经济走廊的区位优势，我们整合资源、技术与资本，在亚洲及国际市场承接并运营具有战略意义的大型项目，致力于为合作伙伴与所在社区创造长期价值。",
      en: "Leveraging our position along the China–Mongolia–Russia economic corridor, we bring together resources, technology and capital to deliver and operate strategic, large-scale projects across Asia and international markets — creating durable value for our partners and the communities we serve.",
    },
  ] satisfies L[],
  pillars: [
    {
      title: { zh: "一体化交付", en: "Integrated Delivery" },
      text: {
        zh: "从规划、融资到建设与运营的全周期能力。",
        en: "Full-cycle capability — from planning and financing to construction and operations.",
      },
    },
    {
      title: { zh: "跨境布局", en: "Cross-Border Reach" },
      text: {
        zh: "覆盖亚洲多国，并延伸至更广阔的国际市场。",
        en: "A presence across Asia, extending into broader international markets.",
      },
    },
    {
      title: { zh: "长期主义", en: "Built to Last" },
      text: {
        zh: "以质量、合规与可持续发展为根本。",
        en: "Grounded in quality, compliance and long-term sustainability.",
      },
    },
  ] as { title: L; text: L }[],
};

/* -------------------------- Businesses --------------------------- */

export const SEGMENTS: { photo: string; title: L; text: L }[] = [
  {
    photo: PHOTOS.segSmartCity,
    title: { zh: "智慧城市开发", en: "Smart City Development" },
    text: {
      zh: "在蒙古国规划与开发新一代智慧城市，融合数字基础设施、清洁能源与现代公共服务。",
      en: "Planning and developing next-generation smart cities — including a flagship project in Mongolia — integrating digital infrastructure, clean energy and modern public services.",
    },
  },
  {
    photo: PHOTOS.segCoal,
    title: { zh: "煤炭贸易与能源", en: "Coal Trading & Energy" },
    text: {
      zh: "自蒙古国采购优质煤炭，构建稳定、高效的跨境能源供应链。",
      en: "Sourcing premium coal from Mongolia and building a stable, efficient cross-border energy supply chain.",
    },
  },
  {
    photo: PHOTOS.segAirport,
    title: { zh: "国际机场建设", en: "International Airport Construction" },
    text: {
      zh: "在多个国家承建现代化机场，涵盖航站楼、跑道及配套设施。",
      en: "Constructing modern airports across multiple countries — terminals, runways and supporting facilities.",
    },
  },
  {
    photo: PHOTOS.segAI,
    title: { zh: "人工智能与科技", en: "AI & Technology" },
    text: {
      zh: "投资并研发人工智能与数字技术，赋能产业升级与智慧城市治理。",
      en: "Investing in and developing artificial intelligence and digital technology to power industrial upgrading and smart-city governance.",
    },
  },
  {
    photo: PHOTOS.segConstruction,
    title: { zh: "工程建设", en: "Construction & Engineering" },
    text: {
      zh: "具备大型工程总承包能力，独立完成设计、施工与交付——我们亲手建造。",
      en: "Full EPC capability — we design, build and deliver major engineering works ourselves.",
    },
  },
  {
    photo: PHOTOS.segMaterials,
    title: { zh: "建材供应与贸易", en: "Building Materials Supply & Trading" },
    text: {
      zh: "整合建材供应链，提供钢材、水泥等大宗建材的采购、仓储与贸易服务。",
      en: "An integrated materials supply chain — procurement, storage and trading of steel, cement and core construction materials.",
    },
  },
  {
    photo: PHOTOS.segMining,
    title: { zh: "矿业与矿产开发", en: "Mining & Mineral Extraction" },
    text: {
      zh: "自有并运营矿山，从事矿产资源的开采、加工与销售。",
      en: "We own and operate mines, engaged in the extraction, processing and sale of mineral resources.",
    },
  },
];

/* ---------------------------- Projects --------------------------- */

export const PROJECTS_INTRO = {
  tag: { zh: "重点项目", en: "Featured Projects" } satisfies L,
  title: {
    zh: "以标志性工程，见证集团实力",
    en: "Landmark projects that define our capability",
  } satisfies L,
};

export const PROJECTS: { photo: string; location: L; title: L; text: L }[] = [
  {
    photo: PHOTOS.projCity,
    location: { zh: "蒙古国", en: "Mongolia" },
    title: { zh: "新城智慧城市开发", en: "New City Smart Development" },
    text: {
      zh: "集数字基建、清洁能源与现代公共服务于一体的新一代城市开发项目。",
      en: "A next-generation urban development integrating digital infrastructure, clean energy and modern public services.",
    },
  },
  {
    photo: PHOTOS.projMine,
    location: { zh: "中蒙边境", en: "China–Mongolia Border" },
    title: { zh: "跨境煤炭与能源走廊", en: "Cross-Border Coal & Energy Corridor" },
    text: {
      zh: "连接蒙古国矿区与中国市场的煤炭采购、物流与供应体系。",
      en: "A coal sourcing and logistics system linking Mongolian mining regions with the Chinese market.",
    },
  },
  {
    photo: PHOTOS.projAirport,
    location: { zh: "亚洲", en: "Asia" },
    title: { zh: "区域国际机场工程", en: "Regional International Airport" },
    text: {
      zh: "现代化航站楼与跑道工程，全面提升区域互联互通能力。",
      en: "Modern terminal and runway works that strengthen regional connectivity.",
    },
  },
  {
    photo: PHOTOS.projArch,
    location: { zh: "多国", en: "Multiple Countries" },
    title: { zh: "城市综合体与基础设施", en: "Urban Complex & Infrastructure" },
    text: {
      zh: "集商业、办公与公共空间于一体的标志性城市综合体。",
      en: "Landmark mixed-use complexes combining commercial, office and public space.",
    },
  },
];

/* ------------------------ Certifications ------------------------- */

export const CERTS_INTRO = {
  tag: { zh: "资质认证", en: "Certifications" } satisfies L,
  title: {
    zh: "以国际标准，保障每一个项目",
    en: "International standards behind every project",
  } satisfies L,
  body: {
    zh: "集团及下属企业已通过多项国际管理体系认证，覆盖质量、环境、职业健康安全、信息安全与能源管理等领域，为全球客户提供值得信赖的交付保障。",
    en: "Our group and subsidiaries hold a wide range of international management-system certifications — spanning quality, environment, occupational health & safety, information security and energy management — assuring trusted delivery for clients worldwide.",
  } satisfies L,
};

export const CERTS: { code: string; name: L }[] = [
  { code: "ISO 9001", name: { zh: "质量管理体系", en: "Quality Management" } },
  {
    code: "ISO 14001",
    name: { zh: "环境管理体系", en: "Environmental Management" },
  },
  {
    code: "ISO 45001",
    name: { zh: "职业健康安全", en: "Occupational Health & Safety" },
  },
  {
    code: "ISO 27001",
    name: { zh: "信息安全管理", en: "Information Security" },
  },
  { code: "ISO 50001", name: { zh: "能源管理体系", en: "Energy Management" } },
  {
    code: "ISO 37001",
    name: { zh: "反贿赂管理", en: "Anti-Bribery Management" },
  },
];

export const CERTS_NOTE = {
  zh: "以及更多国际与行业认证",
  en: "and a growing portfolio of further certifications",
} satisfies L;

/* ------------------------------ Stats ---------------------------- */

export const STATS: { value: number; suffix: string; label: L }[] = [
  { value: 120, suffix: "+", label: { zh: "已交付项目", en: "Projects Delivered" } },
  { value: 20, suffix: "+", label: { zh: "业务覆盖国家", en: "Countries of Operation" } },
  { value: 15, suffix: "+", label: { zh: "集团发展历程（年）", en: "Years of Growth" } },
  { value: 3000, suffix: "+", label: { zh: "集团员工", en: "Group Employees" } },
];

export const STATS_INTRO = {
  tag: { zh: "集团规模", en: "Our Scale" } satisfies L,
  title: {
    zh: "以规模与经验，承载更大的愿景",
    en: "Scale and experience that carry a larger vision",
  } satisfies L,
};

/* ----------------------------- Footer ---------------------------- */

export const CONTACT = {
  tag: { zh: "联系我们", en: "Contact" } satisfies L,
  title: {
    zh: "携手共创下一个标志性项目",
    en: "Let's build the next landmark together",
  } satisfies L,
  text: {
    zh: "无论是战略合作、项目洽谈还是商务咨询，我们期待与您沟通。",
    en: "Whether for strategic partnership, project enquiries or business discussions, we would be glad to hear from you.",
  } satisfies L,
  labels: {
    email: { zh: "电子邮箱", en: "Email" } satisfies L,
    phone: { zh: "电话", en: "Phone" } satisfies L,
    address: { zh: "地址", en: "Address" } satisfies L,
  },
  email: "huisligdm@icloud.com",
  phone: "15049070780",
  address: {
    zh: "呼伦贝尔市海拉尔区民生大厦B栋",
    en: "Building B, Minsheng Mansion, Hailar District, Hulunbuir City",
  } satisfies L,
  rights: {
    zh: "版权所有，保留一切权利。",
    en: "All rights reserved.",
  } satisfies L,
};
