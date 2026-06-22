import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { MASCOT_VIDEO } from "../data/site";
import {
  PestControlIcon,
  TreeFellingIcon,
  PalmTrimmingIcon,
  ExtensionsIcon,
  NewBuildsIcon,
  WaterIcon,
  MaintenanceIcon,
  PlumbingIcon,
  ElectricianIcon,
  PaintingIcon,
  GardenIcon,
  VerifiedIcon,
  DirectIcon,
  LocalIcon,
  FreeIcon,
  HouseMark,
} from "../components/HiHQIcons";
import "../styles/Home.css";

const SUBURBS = ["Centurion", "Pretoria", "Johannesburg", "Sandton", "Midrand"];

const SERVICE_STRIP = [
  { name: "Tree Felling", img: "https://images.unsplash.com/photo-1754527914275-dd96e98a65b7?auto=format&fit=crop&w=720&q=70" },
  { name: "Plumbing", img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=720&q=70" },
  { name: "Pest Control", img: "https://plus.unsplash.com/premium_photo-1682126097276-57e5d1d3f812?auto=format&fit=crop&w=720&q=70" },
  { name: "Extensions & Revamps", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=720&q=70" },
  { name: "Palm Trimming", img: "https://images.unsplash.com/photo-1717964291724-9fa92f4a6fb8?auto=format&fit=crop&w=720&q=70" },
  { name: "New Builds", img: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&w=720&q=70" },
  { name: "Water Purification", img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=720&q=70" },
  { name: "General Maintenance", img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=720&q=70" },
];

const POPULAR = [
  "Pest Control",
  "Tree Felling",
  "Palm Trimming",
  "Extensions & Revamps",
  "New Builds",
  "Water Purification",
  "General Maintenance",
  "Plumbing",
];

const VENDORS = [
  {
    Icon: PestControlIcon,
    category: "Pest Control",
    business: "Bitworx Pest Control",
    desc: "Professional pest management and eradication services for your home.",
    area: "Centurion",
  },
  {
    Icon: TreeFellingIcon,
    category: "Tree Felling",
    business: "Centurion Tree Fellers",
    desc: "Safe and professional tree removal by licensed operators with proper equipment.",
    area: "Centurion",
  },
  {
    Icon: ExtensionsIcon,
    category: "Extensions & Revamps",
    business: "CQF Projects",
    desc: "Home extensions, kitchen and bathroom revamps, and structural alterations by experienced builders.",
    area: "Pretoria",
  },
  {
    Icon: PalmTrimmingIcon,
    category: "Palm Trimming",
    business: "Centurion Palm Trimmers",
    desc: "Specialised palm tree maintenance and trimming by experienced arborists.",
    area: "Centurion",
  },
  {
    Icon: NewBuildsIcon,
    category: "New Builds",
    business: "CQF Projects",
    desc: "New residential and commercial builds managed from foundation to finishing.",
    area: "Gauteng",
  },
  {
    Icon: WaterIcon,
    category: "Water Purification",
    business: "SA Pure Water",
    desc: "Complete water treatment solutions for borehole, municipal, industrial and backup water systems.",
    area: "Gauteng",
  },
  {
    Icon: MaintenanceIcon,
    category: "General Maintenance",
    business: "Health Works Water & Construction",
    desc: "Repairs, tiling, paving, concrete, plumbing, and more. Big or small, handled from start to finish.",
    area: "Centurion",
  },
  {
    Icon: PlumbingIcon,
    category: "Plumbing",
    business: "Noddy & More",
    desc: "Licensed plumbers for leaks, burst pipes, geysers, and installations. Call directly. No middleman.",
    area: "Pretoria",
  },
];

const COMING_SOON = [
  {
    Icon: ElectricianIcon,
    category: "Electrician",
    desc: "Certified electricians for wiring, fault-finding, and compliance certificates.",
  },
  {
    Icon: PaintingIcon,
    category: "Painting",
    desc: "Interior and exterior painting by skilled professionals with quality finishes.",
  },
  {
    Icon: GardenIcon,
    category: "Garden Services",
    desc: "Regular garden maintenance, landscaping, and lawn care services.",
  },
];

const VALUES = [
  {
    Icon: VerifiedIcon,
    title: "Verified contractors",
    desc: "Every professional is vetted before they appear on HiHQ — credentials, references, and past work.",
  },
  {
    Icon: DirectIcon,
    title: "Talk to them directly",
    desc: "No middleman, no spam. Fill the short form on their profile and the contractor calls you back.",
  },
  {
    Icon: LocalIcon,
    title: "Local to your suburb",
    desc: "Centurion, Pretoria, Sandton and surrounds. Real people working in your neighbourhood.",
  },
  {
    Icon: FreeIcon,
    title: "Free for homeowners",
    desc: "Browsing profiles and requesting callbacks is always free — HiHQ steps out once you connect.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Search for a service",
    desc: "Browse the directory or search for what you need. Every service has a verified contractor behind it — and if not, we'll connect you with one.",
  },
  {
    n: "02",
    title: "View their profile",
    desc: "Read real reviews, see past work, and check credentials before making contact. No surprises.",
  },
  {
    n: "03",
    title: "Request a callback",
    desc: "Fill in the short form on their profile. They contact you directly — HiHQ steps out completely.",
  },
];

const Home = () => {
  const [query, setQuery] = useState("");
  const [suburb, setSuburb] = useState("Centurion");

  // Force-play all mascot videos on mount (iOS Safari + strict browsers)
  useEffect(() => {
    const playAll = () => {
      document.querySelectorAll("video[data-autoplay]").forEach((v) => {
        v.muted = true;
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      });
    };
    playAll();
    const t = setTimeout(playAll, 300);
    document.addEventListener("visibilitychange", playAll);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", playAll);
    };
  }, []);

  return (
    <div className="hihq-root" data-testid="home-root">
      <Header />

      {/* ===================== HERO ===================== */}
      <section className="hero" data-testid="hero-section">
        <HouseMark className="hero-watermark" aria-hidden="true" />

        <div className="hihq-container hero-inner">
          <div className="hero-left">
            <div className="eyebrow" data-testid="hero-eyebrow">
              <span className="eyebrow-dot" /> Gauteng&apos;s trusted home services platform
            </div>

            <h1 className="hero-title" data-testid="hero-title">
              Find someone <em>who does it right.</em>
            </h1>

            <p className="hero-sub" data-testid="hero-sub">
              Verified contractors across Centurion, Pretoria and Gauteng — tree felling, plumbing,
              pest control, extensions and more. Free for homeowners.
            </p>

            {/* Search */}
            <div className="search-bar" data-testid="hero-search">
              <div className="search-field search-suburb">
                <MapPin className="w-4 h-4" />
                <select
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  data-testid="search-suburb"
                >
                  {SUBURBS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="search-divider" />
              <div className="search-field search-query">
                <Search className="w-4 h-4" />
                <Input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you need? e.g. tree felling, geyser…"
                  data-testid="search-input"
                />
              </div>
              <Button className="btn-primary search-go" data-testid="search-submit">
                Search
              </Button>
            </div>

            <div className="popular" data-testid="popular-services">
              <span className="popular-label">Popular:</span>
              {POPULAR.slice(0, 6).map((p) => (
                <a key={p} href="#services" className="popular-pill" data-testid={`popular-${p.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  {p}
                </a>
              ))}
              <a href="#services" className="popular-pill is-link" data-testid="popular-all">
                Browse all 30+ <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <ul className="trust-row" data-testid="trust-row">
              <li><span className="tick" /> Verified contractors</li>
              <li><span className="tick" /> Local to your suburb</li>
              <li><span className="tick" /> Quality guaranteed</li>
            </ul>
          </div>

          {/* Hero visual: editorial photo card + mascot float */}
          <div className="hero-right" aria-hidden="true">
            <div className="photo-card">
              <img
                src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80"
                alt=""
                className="photo-img"
              />
              <div className="photo-tag">
                <Star className="w-3.5 h-3.5" fill="#AECB6D" stroke="#AECB6D" />
                <span>4.9 · Verified pro in Centurion</span>
              </div>
            </div>

            <div className="mascot-float" data-testid="hero-mascot">
              <video
                src={MASCOT_VIDEO}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                data-autoplay="true"
                aria-hidden="true"
              />
            </div>

            <div className="hero-stat">
              <div className="hero-stat-num">30+</div>
              <div className="hero-stat-label">services live<br />across Gauteng</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICE STRIP (horizontal scroll) ===================== */}
      <section className="strip" data-testid="service-strip">
        <div className="hihq-container strip-head">
          <div>
            <div className="kicker">Explore</div>
            <h2 className="strip-title">
              Every service we cover, <em>at a glance.</em>
            </h2>
          </div>
          <div className="strip-hint" aria-hidden>
            <span>Swipe</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div className="strip-scroller" data-testid="service-strip-scroller">
          <div className="strip-track">
            {SERVICE_STRIP.map((s) => (
              <a
                key={s.name}
                href="#services"
                className="strip-card"
                data-testid={`strip-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <div className="strip-img-wrap">
                  <img src={s.img} alt={s.name} loading="lazy" />
                  <div className="strip-overlay" />
                </div>
                <div className="strip-meta">
                  <span className="strip-name">{s.name}</span>
                  <span className="strip-arrow"><ArrowUpRight className="w-4 h-4" /></span>
                </div>
              </a>
            ))}

            {/* Browse all 30+ card */}
            <a href="#services" className="strip-card strip-card-all" data-testid="strip-browse-all">
              <div className="strip-img-wrap strip-all-wrap">
                <div className="strip-all-num"><em>30+</em></div>
                <div className="strip-all-line">Services</div>
              </div>
              <div className="strip-meta">
                <span className="strip-name">Browse all services</span>
                <span className="strip-arrow strip-arrow-green"><ArrowUpRight className="w-4 h-4" /></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section className="services" id="services" data-testid="services-section">
        <div className="hihq-container">
          <div className="section-head">
            <div>
              <div className="kicker">Browse</div>
              <h2 className="section-title">
                Service professionals, <em>vetted by us.</em>
              </h2>
            </div>
            <p className="section-lede">
              Every contractor has been verified and has their own dedicated profile page.
              Find the right professional for your project — they reach out, not us.
            </p>
          </div>

          <div className="vendor-grid">
            {VENDORS.map(({ Icon, category, business, desc, area }) => (
              <article key={business} className="vendor-card" data-testid={`vendor-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <div className="vendor-icon"><Icon /></div>
                <div className="vendor-cat">{category}</div>
                <h3 className="vendor-biz">{business}</h3>
                <p className="vendor-desc">{desc}</p>
                <div className="vendor-foot">
                  <span className="vendor-area"><MapPin className="w-3.5 h-3.5" /> {area}</span>
                  <a className="vendor-link" href="#" data-testid={`vendor-link-${business.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                    View profile <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="coming-soon-band">
            <div className="coming-soon-title">
              <span className="kicker">Contractor coming soon</span>
              <p>These services are live — we&apos;re finalising the verified contractor for your area. Leave your details and we&apos;ll match you first.</p>
            </div>
            <div className="coming-soon-grid">
              {COMING_SOON.map(({ Icon, category, desc }) => (
                <div key={category} className="coming-card" data-testid={`coming-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  <div className="vendor-icon vendor-icon-sm"><Icon /></div>
                  <div>
                    <div className="vendor-cat">{category}</div>
                    <p className="vendor-desc">{desc}</p>
                    <a href="#" className="vendor-link vendor-link-sm">Leave your details <ArrowUpRight className="w-3.5 h-3.5" /></a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHY HIHQ (dark) ===================== */}
      <section className="why-band" id="why" data-testid="why-section">
        <div className="hihq-container">
          <div className="why-head">
            <div className="kicker on-dark">Why HiHQ</div>
            <h2 className="section-title on-dark">
              Built for South African homeowners <em>who&apos;d rather not gamble</em> on a contractor.
            </h2>
          </div>

          <div className="why-grid">
            {VALUES.map(({ Icon, title, desc }) => (
              <div key={title} className="why-card" data-testid={`why-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <div className="why-icon"><Icon /></div>
                <h3 className="why-title">{title}</h3>
                <p className="why-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="how" id="how" data-testid="how-section">
        <div className="hihq-container">
          <div className="how-head">
            <div className="kicker">How it works</div>
            <h2 className="section-title">Three steps from problem to professional.</h2>
          </div>

          <ol className="how-grid">
            {STEPS.map(({ n, title, desc }, i) => (
              <li key={n} className="how-step" data-testid={`how-step-${i + 1}`}>
                <div className="how-num">{n}</div>
                <h3 className="how-title">{title}</h3>
                <p className="how-desc">{desc}</p>
                {i < STEPS.length - 1 && <div className="how-connector" aria-hidden />}
              </li>
            ))}
          </ol>

          <div className="how-foot">
            <a href="#" className="text-link" data-testid="see-full-process">
              See the full process <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIAL (dark) ===================== */}
      <section className="testi" data-testid="testimonial-section">
        <div className="hihq-container testi-inner">
          <div className="testi-quotemark" aria-hidden>&ldquo;</div>
          <div className="testi-eye">
            <span className="kicker on-dark">What homeowners say</span>
          </div>
          <blockquote className="testi-quote">
            The BEST palm trimmers in Centurion. Always great service with a smile from the entire team.
            Their work is professional and they clean up properly as they move through the different areas.
            We use them at a townhouse complex. Henno is always giving us extra guidance on our gardens and
            is willing to assist with the small extras when the team is busy.
          </blockquote>
          <div className="testi-by">
            <div className="testi-avatar" aria-hidden>HD</div>
            <div>
              <div className="testi-name">Nalna D.</div>
              <div className="testi-meta">Palm Trimming · Centurion</div>
            </div>
            <div className="testi-stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4" fill="#AECB6D" stroke="#AECB6D" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA (green, mascot moment) ===================== */}
      <section className="cta" data-testid="cta-section">
        <div className="hihq-container cta-inner">
          <div className="cta-text">
            <h2 className="cta-title">
              Ready to find your <em>perfect contractor?</em>
            </h2>
            <p className="cta-sub">
              Browse verified professionals and get in touch directly. Free for homeowners — always.
            </p>
            <div className="cta-actions">
              <Button className="btn-dark" data-testid="cta-find">
                Find a contractor <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
              <Button variant="outline" className="btn-ghost-dark" data-testid="cta-list">
                List your business
              </Button>
            </div>
          </div>
          <div className="cta-mascot" data-testid="cta-mascot">
            <video
              src={MASCOT_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              data-autoplay="true"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <Footer />
    </div>
  );
};

export default Home;
