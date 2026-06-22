import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, ArrowUpRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HouseMark } from "../components/HiHQIcons";
import { VENDORS, COMING_SOON_SERVICES } from "../data/site";
import "../styles/Home.css";
import "../styles/Pages.css";
import "../styles/DarkVariant.css";

const SUBURBS = ["Centurion", "Pretoria", "Johannesburg", "Sandton", "Midrand"];

const ServicesDark = () => {
  const [query, setQuery] = useState("");
  const [suburb, setSuburb] = useState("Centurion");

  const filteredVendors = useMemo(() => {
    if (!query.trim()) return VENDORS;
    const q = query.toLowerCase();
    return VENDORS.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredComing = useMemo(() => {
    if (!query.trim()) return COMING_SOON_SERVICES;
    const q = query.toLowerCase();
    return COMING_SOON_SERVICES.filter((s) => s.name.toLowerCase().includes(q));
  }, [query]);

  const nothing = filteredVendors.length === 0 && filteredComing.length === 0;

  return (
    <div className="hihq-root dark-variant" data-testid="services-root">
      <Header />

      {/* HERO */}
      <section className="page-hero" data-testid="services-hero">
        <HouseMark className="hero-watermark" aria-hidden="true" />
        <div className="hihq-container page-hero-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> Verified professionals</div>
          <h1 className="page-title">
            Every service. <em>One trusted platform.</em>
          </h1>
          <p className="page-lede">
            We&apos;re partnering with Gauteng&apos;s most trusted contractors, each one personally verified, licensed
            and ready to help.
          </p>

          <div className="search-bar" data-testid="services-search">
            <div className="search-field search-suburb">
              <MapPin className="w-4 h-4" />
              <select value={suburb} onChange={(e) => setSuburb(e.target.value)} data-testid="services-suburb">
                {SUBURBS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="search-divider" />
            <div className="search-field search-query">
              <Search className="w-4 h-4" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a service or contractor…"
                data-testid="services-search-input"
              />
            </div>
            <Button className="btn-primary search-go" data-testid="services-search-go">Search</Button>
          </div>

          <ul className="trust-row">
            <li><span className="tick" /> Verified contractors</li>
            <li><span className="tick" /> Local to {suburb}</li>
            <li><span className="tick" /> Quality guaranteed</li>
          </ul>
        </div>
      </section>

      {/* ACTIVE VENDORS */}
      <section className="vendors-section" data-testid="services-vendors">
        <div className="hihq-container">
          <div className="section-head">
            <div>
              <div className="kicker">Verified &amp; Live</div>
              <h2 className="section-title">Contractors you can hire today.</h2>
            </div>
            <p className="section-lede">
              These professionals have passed our 20-point vetting. Tap a profile to read reviews, see past work
              and request a callback.
            </p>
          </div>

          {filteredVendors.length === 0 ? (
            <div className="empty-note" data-testid="vendors-empty">
              No verified contractors match &ldquo;{query}&rdquo;.
              <button className="text-link" onClick={() => setQuery("")}>Clear search</button>
            </div>
          ) : (
            <div className="vendor-grid vendor-grid-4">
              {filteredVendors.map((v) => (
                <Link
                  to={`/services/${v.slug}`}
                  key={v.slug}
                  className="vendor-card vendor-card-link"
                  data-testid={`vendor-${v.slug}`}
                >
                  <div className="vendor-photo">
                    <img src={v.photo} alt={v.name} loading="lazy" />
                    <span className="vendor-badge">{v.category}</span>
                  </div>
                  <div className="vendor-card-body">
                    <h3 className="vendor-biz">{v.name}</h3>
                    <p className="vendor-desc">{v.tagline}</p>
                    <div className="vendor-meta-row">
                      <span className="vendor-rating">
                        <Star className="w-3.5 h-3.5" fill="#AECB6D" stroke="#AECB6D" />
                        <strong>{v.rating.toFixed(1)}</strong>
                        <span className="muted"> · {v.reviews} review{v.reviews === 1 ? "" : "s"}</span>
                      </span>
                      <span className="vendor-area"><MapPin className="w-3.5 h-3.5" /> {v.area}</span>
                    </div>
                    <span className="vendor-view-link">View profile <ArrowUpRight className="w-3.5 h-3.5" /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* COMING SOON */}
      {filteredComing.length > 0 && (
        <section className="coming-section" data-testid="services-coming">
          <div className="hihq-container">
            <div className="section-head">
              <div>
                <div className="kicker">Coming soon</div>
                <h2 className="section-title">Leave your details. <em>We&apos;ll match you first.</em></h2>
              </div>
              <p className="section-lede">
                These services are live in Gauteng — we&apos;re finalising the verified contractor for your area.
                Drop your details and you&apos;ll be at the top of the queue.
              </p>
            </div>

            <div className="coming-grid">
              {filteredComing.map((s) => (
                <Link to={`/services/${s.slug}`} key={s.slug} className="coming-card-v2" data-testid={`coming-${s.slug}`}>
                  <span className="get-quote">Get a quote</span>
                  <h3 className="coming-name">{s.name}</h3>
                  <p className="coming-desc">A verified {s.short} is coming to this platform soon.</p>
                  <span className="coming-link">Leave your details <ArrowUpRight className="w-3.5 h-3.5" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {nothing && (
        <section className="empty-section" data-testid="services-empty">
          <div className="hihq-container empty-inner">
            <h2 className="section-title">No services match your search.</h2>
            <button className="btn-dark" onClick={() => setQuery("")}>Clear filter</button>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta" data-testid="services-cta">
        <div className="hihq-container cta-inner-simple">
          <div className="cta-text">
            <h2 className="cta-title">Can&apos;t find <em>what you&apos;re looking for?</em></h2>
            <p className="cta-sub">
              Get in touch and we&apos;ll connect you with the right professional for your specific project.
            </p>
            <div className="cta-actions">
              <Link to="/contact"><Button className="btn-dark">Get a Free Quote</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesDark;
