import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Instagram, MessageCircle, Sparkles, ShieldCheck, Leaf, Users2, HeartHandshake, Truck, BadgeCheck, HandHeart, Search, ChevronRight } from "lucide-react";

// --- Utility
const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {eyebrow && (
        <p className="text-sm tracking-widest uppercase text-gray-500 mb-2">{eyebrow}</p>
      )}
      {title && (
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-3">{title}</h2>
      )}
      {subtitle && (
        <p className="text-gray-600 max-w-3xl mb-8">{subtitle}</p>
      )}
      {children}
    </div>
  </section>
);

const Pill = ({ icon: Icon, label }) => (
  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-gray-700 bg-white shadow-sm">
    <Icon className="h-4 w-4" /> {label}
  </span>
);

// --- Data (editable)
const site = {
  brand: "MAGS INDIA",
  founder: "Meera Morzaria",
  city: "Rajkot, India",
  socials: {
    instagram: "https://instagram.com/",
    whatsapp: "https://wa.me/91XXXXXXXXXX",
  },
};

const craftsmanshipQuotes = [
  "Craftsmanship is not just the art of making — it's the art of feeling, where every detail is shaped with intention, care, and the quiet strength of a woman’s touch.",
  "She creates with more than skill — she leads with purpose, crafts with heart, and delivers with quiet confidence.",
  "True craftsmanship is a balance of grace and precision — a reflection of the feminine strength behind every thoughtful creation.",
  "In every crafted piece, there’s a woman who dared to lead with empathy, build with purpose, and shape with soul.",
  "Craftsmanship, when led by women, becomes more than a process — it becomes a story of resilience, care, and meaningful design.",
  "She brings more than talent — she brings heart, vision, and the kind of excellence that can’t be taught, only felt.",
  "The feminine touch in craftsmanship isn’t softness — it’s precision with empathy, detail with depth, and beauty with backbone.",
  "In her hands, craftsmanship becomes a statement — of quiet leadership, authentic beauty, and work that speaks before words do.",
  "When women create, they do more than craft — they elevate, inspire, and set new standards for what thoughtful work looks like.",
  "Her craft is her signature — refined, intentional, and unmistakably powerful in its quiet elegance.",
];

const categories = [
  {
    key: "diyas",
    name: "Handpainted Clay Diyas",
    blurb:
      "Exquisite symbols of tradition, artistry, and celebration — molded from natural clay and lovingly handpainted for a radiant glow.",
  },
  {
    key: "rangoli",
    name: "Handcrafted Rangoli",
    blurb:
      "Prayer in color — reusable, radiant rangolis shaped by artisans; a quiet offering of joy, grace, and light.",
  },
  {
    key: "tlights",
    name: "T‑Light Holders",
    blurb:
      "Where art meets tradition in every flicker; guardians of warmth, beauty, and auspicious beginnings.",
  },
  {
    key: "bandarwaars",
    name: "Bandarwaars",
    blurb:
      "Guardians of grace at your threshold — fine fabrics, age‑old motifs, and festive soul.",
  },
  {
    key: "shubhlab",
    name: "Shubh Labh Hangings",
    blurb:
      "Auspicious symbols invoking blessings of wealth, wisdom, and well‑being — crafted with rich textiles and detail.",
  },
  {
    key: "pujathali",
    name: "Puja Thali",
    blurb:
      "A sacred stage for offerings — ornate, serene, and steeped in vintage soul.",
  },
  {
    key: "doorhangings",
    name: "Decorative Door Hangings",
    blurb:
      "Old‑world artistry draped over your doorway — prosperity, protection, and celebration.",
  },
  {
    key: "shagunenv",
    name: "Shagun Envelopes",
    blurb:
      "Carry blessings with dignity and grace — tradition wrapped in festive elegance.",
  },
  {
    key: "giftHampers",
    name: "Diwali Gift Hampers",
    blurb:
      "Thoughtfully curated artisanal blends — light, happiness, and togetherness in every box.",
  },
  {
    key: "weddingHampers",
    name: "Wedding Gift Hampers",
    blurb:
      "Refined keepsakes that honor love, tradition, and gratitude — wrapped in luxurious packaging.",
  },
  {
    key: "corporateHampers",
    name: "Corporate Gift Hampers",
    blurb:
      "Purposeful, sophisticated, memorable — convey appreciation with clean, elegant packaging.",
  },
  {
    key: "returnFavors",
    name: "Return Favors",
    blurb:
      "Graceful expressions of gratitude — customizable keepsakes that linger beyond the celebration.",
  },
  {
    key: "stringArt",
    name: "String Art",
    blurb:
      "Geometry meets imagination — personalised wall art woven one thread at a time.",
  },
  {
    key: "dreamCatchers",
    name: "Dream Catchers",
    blurb:
      "Spiritual talismans for calm and clarity — handcrafted patterns and gentle embellishments.",
  },
  {
    key: "rakhis",
    name: "Handcrafted Rakhi",
    blurb:
      "Sacred threads of protection with om, swastika, and rudraksha — blessings for a lifelong bond.",
  },
  {
    key: "bracelets",
    name: "Modern Minimalistic Bracelets",
    blurb:
      "Less‑is‑more elegance — versatile, lightweight pieces with timeless craftsmanship.",
  },
  {
    key: "cashbox",
    name: "Shagun / Cash Box",
    blurb:
      "Vessels of reverence — transform giving into a cherished ritual of prosperity and goodwill.",
  },
  {
    key: "decorPlatter",
    name: "Handcrafted Décor Platter",
    blurb:
      "Fabric‑forward artistry — silk, brocade, and woven heritage presented with modern elegance.",
  },
  {
    key: "potli",
    name: "Handstitched Potli Bags",
    blurb:
      "Heritage luxury in silk, brocade, Banarasi weaves — adorned with zari, gota, pearls and tassels.",
  },
  {
    key: "sinhasan",
    name: "Handcrafted Sinhasans",
    blurb:
      "Sacred thrones for deities — auspicious motifs, rich fabrics, and devotion in every detail.",
  },
  {
    key: "backdrops",
    name: "Handcrafted Backdrops",
    blurb:
      "Divine settings for mandirs and ceremonies — depth, warmth, and cultural richness.",
  },
  {
    key: "weddingEssentials",
    name: "Wedding Essentials",
    blurb:
      "Puja thalis, shagun boxes, potlis, décor — heritage for modern celebrations, beautifully made.",
  },
  {
    key: "weddingKhes",
    name: "Wedding Khes",
    blurb:
      "Exclusive fabrics and custom prints — ceremonial coverings with personal story and style.",
  },
];

// Placeholder products for demo/merch grid
const demoProducts = categories.slice(0, 12).map((c, i) => ({
  id: c.key,
  name: c.name,
  price: i % 3 === 0 ? "₹699" : i % 3 === 1 ? "₹1,499" : "₹2,299",
  image: `https://picsum.photos/seed/mags-${i}/640/480`,
  description: c.blurb,
}));

const valuePillars = [
  {
    icon: HandHeart,
    title: "Empowerment",
    text:
      "Meaningful work, fair wages, leadership opportunities — empowered women craft empowered futures.",
  },
  {
    icon: ShieldCheck,
    title: "Craftsmanship",
    text:
      "Excellence with precision and heart — up to 85% of each piece meticulously handcrafted.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    text: "Eco‑friendly materials and processes, beautiful and kind to the planet.",
  },
  {
    icon: Users2,
    title: "Community",
    text: "Sisterhood, collaboration, shared success — when one woman rises, we all rise.",
  },
];

const whyUs = [
  {
    icon: BadgeCheck,
    title: "We Manufacture",
    text: "End‑to‑end control over quality, design integrity, and delivery timelines.",
  },
  {
    icon: Sparkles,
    title: "Fabric‑First Design",
    text: "In‑house printed textiles and exclusive design library ensure originality.",
  },
  {
    icon: HeartHandshake,
    title: "Heritage x Global",
    text: "From Indian classics to globally inspired motifs — including a distinct Moroccan line.",
  },
  {
    icon: HandHeart,
    title: "Hand‑crafted Detail",
    text: "Up to 85% handcrafting — preserving artisanal techniques with precision.",
  },
  {
    icon: ShoppingBag,
    title: "Purposeful Gifting",
    text: "Aesthetics + function + thoughtful packaging for memorable experiences.",
  },
  {
    icon: Truck,
    title: "Versatile Range",
    text: "Décor, accessories, stationery — from weddings & festivals to corporate milestones.",
  },
];

const steps = [
  "Browse & select your product",
  "Order via Instagram DM or WhatsApp",
  "Receive a customized quotation",
  "Confirm address & complete payment",
  "Your handcrafted product ships promptly",
];

// --- Components
const Header = () => (
  <div className="sticky top-0 z-50 backdrop-blur bg-white/75 border-b">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-3">
          <Sparkles className="h-6 w-6" />
          <span className="font-semibold tracking-tight">{site.brand}</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#shop" className="hover:text-gray-900 text-gray-600">Shop</a>
          <a href="#about" className="hover:text-gray-900 text-gray-600">About</a>
          <a href="#values" className="hover:text-gray-900 text-gray-600">Values</a>
          <a href="#pillars" className="hover:text-gray-900 text-gray-600">Pillars</a>
          <a href="#ordering" className="hover:text-gray-900 text-gray-600">Order</a>
          <a href="#contact" className="hover:text-gray-900 text-gray-600">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 border shadow-sm hover:shadow transition"
          >
            <Instagram className="h-4 w-4" /> <span className="hidden sm:inline">Instagram</span>
          </a>
          <a
            href={site.socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 border shadow-sm hover:shadow transition"
          >
            <MessageCircle className="h-4 w-4" /> <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section id="home" className="relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100 via-white to-white" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-28 md:pb-24 relative">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="inline-flex items-center gap-2 mb-6">
          <Pill icon={Sparkles} label="Handcrafted • Women‑Led • Fabric‑First" />
        </div>
        <h1 className="text-3xl md:text-6xl font-semibold tracking-tight text-gray-900 max-w-4xl">
          Tradition dances with imagination.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl">
          Founded by {site.founder} in {site.city}, {site.brand} is a house of handcrafted elegance — celebrating women
          artisans whose gifted hands turn raw materials into timeless treasures.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#shop" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gray-900 text-white shadow hover:shadow-md">
            <ShoppingBag className="h-5 w-5" /> Shop Collection
          </a>
          <a href="#about" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border shadow hover:shadow-md">
            Learn More <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
      <div className="mt-12 grid md:grid-cols-3 gap-4">
        {craftsmanshipQuotes.slice(0,3).map((q, i) => (
          <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="p-6 rounded-2xl bg-white/70 backdrop-blur border shadow-sm">
            <p className="text-gray-800">“{q}”</p>
          </motion.blockquote>
        ))}
      </div>
    </div>
  </section>
);

const SearchBar = () => (
  <div className="relative">
    <Search className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
    <input
      placeholder="Search products, rituals, occasions..."
      className="w-full rounded-2xl border pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
    />
  </div>
);

const ProductCard = ({ p }) => (
  <motion.div whileHover={{ y: -4 }} className="rounded-2xl border bg-white overflow-hidden shadow-sm">
    <div className="aspect-square overflow-hidden">
      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
    </div>
    <div className="p-4">
      <h3 className="font-medium text-gray-900">{p.name}</h3>
      <p className="text-sm text-gray-600 line-clamp-2 mt-1">{p.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-semibold">{p.price}</span>
        <button className="rounded-xl px-3 py-2 border hover:bg-gray-50">Add to cart</button>
      </div>
    </div>
  </motion.div>
);

const CategoryCard = ({ c }) => (
  <motion.a whileHover={{ y: -4 }} href={`#cat-${c.key}`} className="rounded-2xl border bg-white p-6 shadow-sm block">
    <h3 className="text-lg font-medium text-gray-900">{c.name}</h3>
    <p className="text-sm text-gray-600 mt-2">{c.blurb}</p>
    <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
      Explore <ChevronRight className="h-4 w-4" />
    </div>
  </motion.a>
);

const Values = () => (
  <Section id="values" eyebrow="Our Values" title="What we live by">
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {valuePillars.map((v, i) => (
        <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
          <v.icon className="h-6 w-6" />
          <h4 className="mt-3 font-medium">{v.title}</h4>
          <p className="text-sm text-gray-600 mt-2">{v.text}</p>
        </div>
      ))}
    </div>
  </Section>
);

const WhyChooseUs = () => (
  <Section id="whyus" eyebrow="Why Choose Us?" title="Designed different. Built with purpose." subtitle="Principles that define our identity in a saturated market.">
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      {whyUs.map((w, i) => (
        <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
          <w.icon className="h-6 w-6" />
          <h4 className="mt-3 font-medium">{w.title}</h4>
          <p className="text-sm text-gray-600 mt-2">{w.text}</p>
        </div>
      ))}
    </div>
  </Section>
);

const About = () => (
  <Section
    id="about"
    eyebrow="About Us"
    title="A movement of women’s hands shaping beauty."
    subtitle={`At MEERA’s ART AND GIFT STUDIO (${site.brand}), we don’t just create Diwali décor — we create a movement. A movement where every handcrafted product carries resilience, grace, and the indomitable strength of women.`}
  >
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-gray-700 leading-relaxed">
          We are a collective of artisans, mostly women, who pour passion, creativity, and heart into every piece. Each diya, rangoli, shubh labh and bandarwaar is more than decoration — it’s a symbol of women lifting each other up, breaking barriers, and shaping their own futures.
        </p>
        <p className="text-gray-700 mt-4 leading-relaxed">
          Our mission is to create timeless, meaningful décor while empowering women artisans across India with fair wages, training, and leadership opportunities. When you buy from us, you celebrate women’s potential, creativity, and resilience.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Pill icon={HandHeart} label="Empowered Women" />
          <Pill icon={ShieldCheck} label="Authentic Craftsmanship" />
          <Pill icon={Leaf} label="Sustainable Practices" />
        </div>
      </div>
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h4 className="font-medium text-gray-900">Founder’s Note</h4>
        <p className="text-gray-700 mt-2 leading-relaxed">
          Welcome to {site.brand} — where tradition dances with imagination, and every creation is a verse of beauty. Founded by {site.founder} in {site.city}, we celebrate the artistry of women whose gifted hands turn raw materials into timeless treasures.
        </p>
        <p className="text-gray-700 mt-4 leading-relaxed">
          We are rooted in India’s heritage yet reaching towards the world. From the courtyards of Rajkot to living rooms across continents, {site.brand} is more than a brand — it is a movement of women’s hands shaping beauty, spreading joy, and carrying the soul of India into the world.
        </p>
        <p className="mt-6 font-medium">— With love, {site.founder}</p>
      </div>
    </div>
  </Section>
);

const Pillars = () => (
  <Section id="pillars" eyebrow="Our Pillars" title="Handcrafted with soul. Women, our inspiration." subtitle="Rooted in heritage, reaching the world — with quality as a promise kept.">
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h4 className="font-medium">Handcrafted with Soul</h4>
        <p className="text-sm text-gray-600 mt-2">Every creation is a poem in form — crafted by patient hands, carrying whispers of tradition, shaped with love in every detail.</p>
      </div>
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h4 className="font-medium">Women, Our Inspiration</h4>
        <p className="text-sm text-gray-600 mt-2">We stand with women artisans — the heartbeat of our brand. Their skill and spirit weave stories of hope and independence.</p>
      </div>
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h4 className="font-medium">Rooted in Heritage</h4>
        <p className="text-sm text-gray-600 mt-2">Born from the soil of India, our creations travel far — bridging hearts across cultures with human warmth.</p>
      </div>
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h4 className="font-medium">Quality, A Promise Kept</h4>
        <p className="text-sm text-gray-600 mt-2">Every piece is a promise of beauty and care — honoring both the maker and the one who receives.</p>
      </div>
    </div>
  </Section>
);

const Journey = () => (
  <Section id="journey" eyebrow="Our Journey" title="From a humble dream (2020) to a vibrant movement.">
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <p className="text-gray-700 leading-relaxed">
        What began as a humble dream in 2020 has blossomed into a vibrant story of women, craft, and courage. Each piece is a song of resilience, an echo of tradition, and a promise to the future — weaving the past into the present and empowering women to shape tomorrow.
      </p>
    </div>
  </Section>
);

const Ordering = () => (
  <Section id="ordering" eyebrow="Corporate & Efficient" title="Seamless Ordering Procedure">
    <ol className="grid md:grid-cols-5 gap-4 list-decimal list-inside">
      {steps.map((s, i) => (
        <li key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
          <span className="block font-medium">Step {i + 1}</span>
          <p className="text-sm text-gray-600 mt-1">{s}</p>
        </li>
      ))}
    </ol>
    <div className="mt-6 flex flex-wrap gap-3">
      <a href={site.socials.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-green-600 text-white shadow hover:shadow-md">
        <MessageCircle className="h-5 w-5" /> Order on WhatsApp
      </a>
      <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border shadow hover:shadow-md">
        <Instagram className="h-5 w-5" /> DM on Instagram
      </a>
    </div>
  </Section>
);

const MerchGrid = () => (
  <Section id="shop" eyebrow="Shop the Collection" title="Crafted for Diwali, weddings, and life’s keepsakes." subtitle="Browse featured products. Categories below for the full range.">
    <div className="mb-6"><SearchBar /></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {demoProducts.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  </Section>
);

const CategoryDirectory = () => (
  <Section id="categories" eyebrow="Browse by Category" title="From sacred rituals to thoughtful gifts.">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {categories.map((c) => (
        <CategoryCard key={c.key} c={c} />
      ))}
    </div>
  </Section>
);

const CategoryLongform = () => (
  <div>
    {categories.map((c) => (
      <Section key={c.key} id={`cat-${c.key}`} title={c.name} subtitle={c.blurb}>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">
              {/* Placeholder long descriptions could be extended with product‑specific details, dimensions, care, and variants. */}
              {c.blurb} Explore customisations, fabric choices, and packaging tailored to your occasion.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Pill icon={BadgeCheck} label="Made to order" />
              <Pill icon={Leaf} label="Eco‑friendly" />
              <Pill icon={ShieldCheck} label="Quality assured" />
            </div>
            <div className="mt-6">
              <a href="#ordering" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border shadow hover:shadow-md">Request Quote <ChevronRight className="h-4 w-4" /></a>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[0,1,2,3].map((idx) => (
              <div key={idx} className="rounded-2xl border overflow-hidden">
                <img src={`https://picsum.photos/seed/${c.key}-${idx}/640/480`} alt={c.name} className="w-full h-48 object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Section>
    ))}
  </div>
);

const Footer = () => (
  <footer id="contact" className="bg-gray-50 border-t">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold"><Sparkles className="h-5 w-5" /> {site.brand}</div>
          <p className="text-sm text-gray-600 mt-3">Handcrafted elegance • Women‑led • Fabric‑first design</p>
        </div>
        <div>
          <h4 className="font-medium">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li><a href="#shop" className="hover:text-gray-900">Shop</a></li>
            <li><a href="#categories" className="hover:text-gray-900">Categories</a></li>
            <li><a href="#about" className="hover:text-gray-900">About</a></li>
            <li><a href="#values" className="hover:text-gray-900">Values</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Support</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li><a href="#ordering" className="hover:text-gray-900">Ordering</a></li>
            <li><a href="#contact" className="hover:text-gray-900">Contact</a></li>
            <li><a href="#journey" className="hover:text-gray-900">Our Journey</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Stay in touch</h4>
          <div className="mt-3 flex items-center gap-3">
            <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 border shadow-sm hover:shadow"><Instagram className="h-4 w-4" /> Instagram</a>
            <a href={site.socials.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 border shadow-sm hover:shadow"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t text-xs text-gray-500 flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
        <div className="flex flex-wrap gap-2">
          {craftsmanshipQuotes.slice(3,6).map((q, i) => (
            <span key={i} className="italic">“{q}”</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default function MagsIndiaEcomDraft() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <Hero />
      <MerchGrid />
      <CategoryDirectory />
      <About />
      <Values />
      <WhyChooseUs />
      <Pillars />
      <Journey />
      <Ordering />
      <CategoryLongform />
      <Footer />
    </div>
  );
}
