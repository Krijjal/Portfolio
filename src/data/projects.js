/**
 * Case studies shown in the home showcase, the hero wall and the /work deck.
 */
import { withBase } from "@/lib/asset";

export const projects = [
  {
    id: "tgmena",
    name: "TGMENA",
    sector: "Digital growth",
    tagline: "Digital ecosystem delivery across product pages, growth surfaces, and operational workflows.",
    context:
      "At TGMENA, I led and shipped web products and growth-focused surfaces where content quality, performance, and structured delivery directly impacted visibility and business momentum.",
    problem:
      "The challenge was balancing speed and quality across multiple workstreams while keeping architecture, SEO discipline, and production stability aligned.",
    solution:
      "Established clear implementation patterns, shipped critical frontend and backend tasks, and aligned technical SEO, performance improvements, and execution standards across releases.",
    stack: ["Next.js", "Node.js", "MySQL", "Technical SEO", "Performance optimization"],
    outcome:
      "Improved delivery consistency and search-performance outcomes with production-ready launches supported by clearer engineering standards.",
    proofPoints: [
      "Multiple production releases shipped with cross-team coordination",
      "Technical SEO and performance improvements integrated into delivery flow",
    ],
    imageUrl: withBase("/projects/tgmena.webp"),
    liveUrl: "https://tgmena.com",
  },
  {
    id: "cham-clinic",
    name: "Cham Clinic",
    sector: "Healthcare",
    tagline: "Bilingual healthcare platform for specialty and corporate medical services.",
    context:
      "Cham Clinic is a bilingual healthcare website for a specialty medical center in Damascus offering outpatient care, emergency services, diagnostic imaging, laboratory testing, telemedicine, and corporate medical services.",
    problem:
      "The platform needed to present complex medical services, physician profiles, and corporate health programs in a clear, trust focused structure for both Arabic and English audiences.",
    solution:
      "Designed and implemented a bilingual medical website focused on service discovery, physician visibility, and patient communication, with dedicated sections for specialty clinics, diagnostics, telemedicine, and workplace health offerings.",
    stack: ["WordPress", "UI/UX", "Bilingual UX", "Healthcare content architecture", "Responsive UI"],
    outcome: "Delivered a professional, trust first medical web presence with strong service clarity and communication flow.",
    proofPoints: ["Live bilingual production website", "Service, doctor, and corporate program IA shipped end to end"],
    imageUrl: withBase("/projects/cham-clinic.webp"),
    liveUrl: "https://cham.clinic",
  },
  {
    id: "oppolia-ksa",
    name: "Oppolia KSA",
    sector: "Home interiors",
    tagline: "Saudi focused home interiors platform with premium catalog presentation.",
    context:
      "Oppolia KSA is a Saudi facing product and brand website focused on home solutions including kitchens, wardrobes, bedroom furniture, bathroom units, internal doors, and complete home packages.",
    problem:
      "The website needed to balance broad product exploration with premium brand positioning, while keeping navigation and lead generation touchpoints clear.",
    solution:
      "Built a product focused home interiors website with structured category browsing, strong branding, quality and value messaging, and clear conversion paths for enquiries.",
    stack: ["WordPress", "UI/UX", "Technical SEO", "Catalog UX", "Brand first UI", "Lead generation structure"],
    outcome: "Shipped a polished Saudi market web experience that supports both discovery and sales conversations.",
    proofPoints: ["Live production catalog website", "Category architecture and enquiry paths implemented for conversion"],
    imageUrl: withBase("/projects/oppolia-ksa.webp"),
    liveUrl: "https://oppoliaksa.com",
  },
  {
    id: "oppolia-online",
    name: "Oppolia Online",
    sector: "Kitchen services",
    tagline: "Service led kitchen journey from booking to installation.",
    context:
      "Oppolia Online is a service led platform built around ordering a kitchen design journey online, from appointment booking to home measurement, design follow up, delivery, and installation.",
    problem:
      "The site needed to translate a complex showroom workflow into a simple digital journey users could understand and trust.",
    solution:
      "Created a guided online experience that walks users through each step: appointment, home visit, measurement capture, design process, client follow up, and final installation.",
    stack: ["Laravel", "UI/UX", "Laravel Blade (Front-end)", "Service journey UX", "Conversion copy structure"],
    outcome: "Delivered a clear and personalized online process that simplifies the path from idea to installed kitchen.",
    proofPoints: ["Live service-journey website", "Appointment-to-installation journey mapped and shipped"],
    imageUrl: withBase("/projects/oppolia-online.webp"),
    liveUrl: "https://oppoliaonline.com",
  },
  {
    id: "tarta-de-amor",
    name: "Tarta de Amor",
    sector: "Dessert brand",
    tagline: "Brand led dessert experience built on emotion and presentation.",
    context:
      "Tarta De Amor is a premium dessert and cake brand website centered around handcrafted products, storytelling, and elevated visual presentation.",
    problem:
      "The brand needed a digital presence that felt experiential, not transactional, while still supporting product visibility and action.",
    solution:
      "Built a narrative first website combining premium brand language, signature product highlights, artisanal process storytelling, packaging focused sections, and social proof elements.",
    stack: ["Shopify Liquid", "Brand storytelling", "Premium UI", "Responsive commerce presentation"],
    outcome: "Delivered a strong emotional brand identity that makes the product feel like an experience.",
    proofPoints: ["Live premium brand website", "Story-led product presentation and key brand sections delivered"],
    imageUrl: withBase("/projects/tarta-de-amor.webp"),
    liveUrl: "https://tartadeamor.com",
  },
  {
    id: "toyslab-ksa",
    name: "ToysLab KSA",
    sector: "Toy ecommerce",
    tagline: "Bilingual toy ecommerce with category first shopping flow.",
    context:
      "Toys Lab KSA is an Arabic and English toy ecommerce website focused on educational and category based shopping, including STEM and activity driven products.",
    problem:
      "The storefront needed to simplify product discovery for parents across many categories while preserving playful merchandising.",
    solution:
      "Built a bilingual retail experience with clear category architecture, segmented browsing flows, and product focused merchandising across educational and lifestyle toy sections.",
    stack: ["Shopify Liquid", "UI/UX", "Bilingual navigation", "Retail category architecture"],
    outcome: "Delivered a playful but structured store experience optimized for product discovery and shopping clarity.",
    proofPoints: ["Live bilingual ecommerce storefront", "Product discovery and category navigation rebuilt for scale"],
    imageUrl: withBase("/projects/toyslab-ksa.webp"),
    liveUrl: "https://toyslabksa.com",
  },
  {
    id: "hadiha",
    name: "Hadiha",
    sector: "Wellness ecommerce",
    tagline: "Niche ecommerce brand centered on calm and stress relief.",
    context:
      "Hadiha is a calming products ecommerce brand built around stress relief and tactile comfort, positioning products as everyday emotional relief tools.",
    problem:
      "The challenge was differentiating the store from generic gift websites while making the emotional brand angle immediately clear.",
    solution:
      "Developed a product first experience with strong calm focused messaging, landing page clarity, and storytelling that reframes tactile products as a recognizable lifestyle concept.",
    stack: ["Shopify Liquid", "UI/UX", "Niche brand positioning", "Conversion copy", "Ecommerce layout"],
    outcome: "Created a distinct identity driven storefront with clear emotional positioning and focused product communication.",
    proofPoints: ["Live niche ecommerce website", "Messaging and merchandising aligned to brand positioning"],
    imageUrl: withBase("/projects/hadiha.webp"),
    liveUrl: "https://hadiha.com",
  },
  {
    id: "ai-syria",
    name: "AI Syria",
    sector: "Education nonprofit",
    tagline: "Mission driven platform for AI education and entrepreneurship in Syria.",
    context:
      "AI Syria is a nonprofit style community and education platform supporting students, researchers, developers, and entrepreneurs through AI training, content, and initiatives.",
    problem:
      "The platform needed to communicate programs, communities, and partnership opportunities with clarity and institutional credibility.",
    solution:
      "Built a mission led awareness and engagement website presenting in center training, online resources, technical communities, and partnership building pathways.",
    stack: ["WordPress", "UI/UX", "Community platform UX", "Arabic first content structure", "Responsive web"],
    outcome: "Delivered a modern engagement platform aligned with education, community growth, and initiative visibility.",
    proofPoints: ["Live nonprofit/community platform", "Arabic-first information architecture and engagement paths delivered"],
    imageUrl: withBase("/projects/ai-syria.webp"),
    liveUrl: "https://aisyria.org",
  },
  {
    id: "gravity-wrestling",
    name: "Gravity Wrestling Academy",
    sector: "Sports academy",
    tagline: "Sports academy website for a wrestling brand in Jeddah.",
    context:
      "Gravity is a sports academy website developed for a wrestling brand in Jeddah, focused on presenting the academy identity and services through a modern web presence.",
    problem:
      "The site needed to establish clear brand presence and service communication with limited publicly crawlable long form content.",
    solution:
      "Built a clean, modern academy interface prioritizing brand identity, service clarity, and streamlined visitor navigation.",
    stack: ["Next.js", "UI/UX", "Sports brand web design", "Responsive frontend"],
    outcome: "Delivered a professional academy web presence optimized for first impression and service discovery.",
    proofPoints: ["Live sports academy website", "Brand and service presentation shipped in responsive layout"],
    imageUrl: withBase("/projects/gravity-wrestling.webp"),
    liveUrl: "https://gravity-teal.vercel.app",
  },
  {
    id: "kraken-production",
    name: "Kraken: Video Production & Photography",
    sector: "Video production",
    tagline: "Creative portfolio website for a production and photography brand.",
    context:
      "Kraken is a creative portfolio website built to present video production and photography services through a clean, modern client facing experience.",
    problem:
      "The platform needed to showcase visual identity and services clearly while keeping the browsing experience simple and polished.",
    solution:
      "Implemented a visual first portfolio structure with modern layout hierarchy and service oriented presentation.",
    stack: ["Next.js", "UI/UX", "Creative portfolio UX", "Visual presentation design"],
    outcome: "Delivered a clean production brand website designed to showcase services and strengthen presentation quality.",
    proofPoints: ["Live creative portfolio website", "Service-led visual hierarchy and navigation implemented"],
    imageUrl: withBase("/projects/kraken.webp"),
    liveUrl: "https://kraken-brown.vercel.app",
  },
  {
    id: "tbz",
    name: "Tarek Bin Ziad (TBZ)",
    sector: "Industrial solar",
    tagline: "Bilingual industrial solar EPC site built for credibility-first B2B and government buyers.",
    context:
      "TBZ is a bilingual (Arabic/English) marketing and lead-generation website for an industrial solar and electrical-systems EPC contractor operating in Syria and the wider Middle East, built for facility owners, procurement teams, and government entities evaluating solar and storage installations.",
    problem:
      "These buyers convert on trust in execution capability, not a sales pitch, and needed to be served with Arabic as the primary market and canonical locale, English routed as secondary for regional and international buyers, not the other way around.",
    solution:
      "Built an industrial, engineering-led design system instead of a startup look: a cool neutral canvas, a dark brand shell for header and footer, orange reserved strictly for calls to action, and Poppins paired with Tajawal for Arabic. Centralized SEO through shared metadata and JSON-LD builders reused across every page rather than duplicated per page. Added an anime.js motion system built on one easing curve site-wide, by design with no bounce or spring, including a scroll-reveal primitive, an orchestrated hero entrance, and a first-load splash where the real logo draws itself in and flies into the header position.",
    stack: ["Next.js (App Router)", "TypeScript", "animejs", "Bilingual i18n (Arabic/English)", "Technical SEO", "Vercel"],
    outcome:
      "Shipped a production bilingual EPC site with a disciplined technical-SEO foundation and a brand-consistent motion system, built around inquiry, WhatsApp, and company-profile-download conversion paths rather than checkout.",
    proofPoints: [
      "Live bilingual production site at tarekbinziad.com (Arabic canonical, English secondary)",
      "Shared metadata and JSON-LD builders reused across every page instead of per-page duplication",
      "Media pipeline discipline: source imagery recompressed from 54MB to 8.9MB; the hero video defers off mobile, reduced-motion, and save-data connections",
    ],
    imageUrl: withBase("/projects/tbz.webp"),
    liveUrl: "https://tarekbinziad.com",
  },
  {
    id: "elite-edition",
    name: "Elite Edition",
    sector: "Luxury automotive",
    tagline: "Luxury automotive showroom platform with enquiry driven conversion.",
    context:
      "Elite Edition is a Riyadh luxury automotive showroom website presenting hand picked inventory and high touch services including test drives, trade ins, financing, sourcing, and after sales care.",
    problem:
      "The site needed to communicate exclusivity and personal service while guiding high intent visitors toward enquiry rather than direct checkout.",
    solution:
      "Built a premium browsing experience with curated vehicle spotlight sections, service led trust messaging, and enquiry first conversion flow.",
    stack: ["Next.js", "UI/UX", "Luxury UI systems", "Inventory presentation architecture", "Conversion focused UX"],
    outcome: "Delivered a polished showroom website aligned with premium positioning and high touch customer journeys.",
    proofPoints: ["Live luxury showroom website", "Enquiry-first inventory and service journey deployed"],
    imageUrl: withBase("/projects/elite-edition.webp"),
    liveUrl: "https://elite-edition.vercel.app/en",
  },
  {
    id: "kreston-ksa",
    name: "Kreston KSA",
    sector: "Accounting & audit",
    tagline: "Bilingual site for Kreston Sindi Batterjee, a Saudi accounting and audit firm since 1982.",
    context:
      "Kreston Sindi Batterjee is a Saudi accounting, auditing, and financial and tax advisory firm founded in 1982, with 8+ branches across the Kingdom and membership of Kreston International, a network of 186 firms in 100+ countries.",
    problem:
      "A firm with four decades of history and an international network needed a site that showed both its local depth and its global standards, served Arabic and English clients equally, and made a broad list of professional services easy to navigate.",
    solution:
      "Built a bilingual site that leads with the firm's track record and Kreston membership, organizes services such as tax and zakat advisory, financial statement audit, feasibility studies, M&A, restructuring and local content certificates, and adds a worldwide Kreston firm finder alongside work and careers sections.",
    stack: ["Next.js", "Bilingual i18n (Arabic/English)", "UI/UX", "Professional services IA"],
    outcome:
      "Delivered a production bilingual site on the firm's own domain that pairs more than 40 years of local practice with Kreston's global network.",
    proofPoints: [
      "Live on the firm's own .sa domain in Arabic and English",
      "Service catalogue, global firm finder, work and careers sections in one structure",
    ],
    imageUrl: withBase("/projects/kreston-ksa.webp"),
    liveUrl: "https://www.sbkreston.sa",
  },
  {
    id: "sb-consulting",
    name: "SB Consulting",
    sector: "Financial advisory",
    tagline: "Bilingual site for a Jeddah financial advisory firm: modelling, valuation and corporate finance.",
    context:
      "SB Consulting is a financial advisory firm in Jeddah offering financial modelling, mergers and acquisitions, feasibility studies, financing and capital advisory, restructuring and insolvency, and planning, budgeting and forecasting for businesses across Saudi Arabia.",
    problem:
      "Advisory firms sell judgment, so the site had to signal senior expertise and discretion to Saudi business owners in both Arabic and English, and make six specialist services easy to tell apart.",
    solution:
      "Designed a restrained, premium identity with a dedicated Arabic type pairing, organized the firm's story into about, approach and services, and gave each service a clear description and a direct route to contact.",
    stack: ["Next.js", "Bilingual i18n (Arabic/English)", "UI/UX", "Premium brand UI", "Vercel"],
    outcome:
      "Shipped a credible bilingual presence that presents the firm's six advisory services clearly and leads straight to a conversation.",
    proofPoints: [
      "Live bilingual site with a dedicated Arabic typeface pairing",
      "Six advisory services structured from first question to closed outcome",
    ],
    imageUrl: withBase("/projects/sb-consulting.webp"),
    liveUrl: "https://sb-consulting-xi.vercel.app",
  },
  {
    id: "peace-city-world",
    name: "Peace City World",
    sector: "Urban development",
    tagline: "Bilingual platform for a master developer building sustainable Peace Cities worldwide.",
    context:
      "Peace City World presents itself as the global platform for building and developing Peace Cities: sustainable master developments in support of the UN Sustainable Development Goals 2030, spanning smart cities, the PCW Tech Group and a sustainable food program.",
    problem:
      "A large, long-horizon vision had to read as credible to investors, partners and governments in English and Arabic, without dissolving into abstract mission statements.",
    solution:
      "Structured the site around what the developer actually does: capabilities, featured projects and territories, partners, a gallery and a dedicated investor path, with Arabic and English versions of every page.",
    stack: ["Next.js", "Bilingual i18n (Arabic/English)", "UI/UX", "Investor-facing content architecture", "Vercel"],
    outcome:
      "Delivered a bilingual platform that turns a global development vision into clear paths for investors, partners and governments.",
    proofPoints: [
      "Live bilingual site with Arabic and English routes",
      "Dedicated sections for capabilities, featured projects and territories, and investors",
    ],
    imageUrl: withBase("/projects/peace-city.webp"),
    liveUrl: "https://peacecity.vercel.app",
  },
  {
    id: "brilliant-homes-painters",
    name: "Brilliant Homes Painters",
    sector: "Home services",
    tagline: "Lead-focused site for an owner-run house painting company in London, Ontario.",
    context:
      "Brilliant Homes Painters is an interior, exterior and kitchen cabinet painting company in London, Ontario, where the owner, Moni, quotes every job, paints with his crew and walks every room with the homeowner before they pay.",
    problem:
      "Local painting is a crowded, trust-driven search: homeowners compare a handful of near-identical contractors and call the one that feels most reliable, so the site had to make this owner's personal guarantees obvious and turn a visit into an estimate request.",
    solution:
      "Led with the owner and his commitments (on every job, no deposit, same-day free estimate, 3-year warranty), then backed them with before-and-after photos from his own jobs, a plain walkthrough of how a painting day runs, homeowner reviews and a FAQ, with a call button and an estimate form on every screen.",
    stack: ["Next.js", "Local SEO", "UI/UX", "Lead generation", "Conversion copywriting"],
    outcome:
      "Shipped a fast, locally focused site that presents a small owner-run business as the dependable choice and routes visitors straight to a call or a free estimate.",
    proofPoints: [
      "Live at brillianthomespainters.ca, targeting London, Ontario searches",
      "Clear calls to action throughout: phone, free-estimate form and same-day response",
    ],
    imageUrl: withBase("/projects/brilliant-homes.webp"),
    liveUrl: "https://www.brillianthomespainters.ca",
  },
];
