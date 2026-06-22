import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, MapPin, ShieldCheck, Phone, Mail, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { VENDORS, COMING_SOON_SERVICES, CONTACT } from "../data/site";
import "../styles/Home.css";
import "../styles/Pages.css";

const ComingSoonView = ({ slug }) => {
  const service = COMING_SOON_SERVICES.find((s) => s.slug === slug);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | loading | success
  const [errors, setErrors] = useState({});

  if (!service) {
    return (
      <div className="hihq-root" data-testid="vendor-not-found">
        <Header />
        <section className="page-hero">
          <div className="hihq-container page-hero-inner">
            <h1 className="page-title">Service not found</h1>
            <p className="page-lede">We don&apos;t have that page yet. Browse all services to find what you need.</p>
            <Link to="/services" className="btn-dark">Back to services</Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    else if (!/^(\+?27|0)[ ]?\d{2}[ ]?\d{3}[ ]?\d{4}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Please enter a valid SA number (e.g. 082 123 4567)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setState("loading");
    setTimeout(() => setState("success"), 700);
  };

  return (
    <div className="hihq-root" data-testid={`coming-soon-${service.slug}`}>
      <Header />

      <section className="vendor-hero" data-testid="coming-soon-hero">
        <div className="hihq-container vendor-hero-inner">
          <Link to="/services" className="back-link"><ArrowUpRight className="w-3.5 h-3.5 rotate-180" /> Back to services</Link>
          <div className="eyebrow"><span className="eyebrow-dot" /> Coming soon to HiHQ</div>
          <h1 className="page-title">
            {service.name} <em>— coming soon.</em>
          </h1>
          <p className="page-lede">
            A verified {service.short} is being onboarded to the HiHQ platform. Drop your details and we&apos;ll match
            you the moment they&apos;re live in Gauteng.
          </p>
        </div>
      </section>

      <section className="vendor-body" data-testid="coming-soon-body">
        <div className="hihq-container vendor-body-grid">
          <div className="vendor-content">
            <h2 className="vendor-section-title">What you can expect</h2>
            <ul className="vendor-list">
              <li><Check className="w-4 h-4" /> A personally vetted {service.short} — licence and insurance verified</li>
              <li><Check className="w-4 h-4" /> Direct introduction to the contractor — no middleman quotes</li>
              <li><Check className="w-4 h-4" /> Free for homeowners, always</li>
              <li><Check className="w-4 h-4" /> Genuine reviews from Gauteng homeowners on the profile</li>
            </ul>

            <h2 className="vendor-section-title">Why we&apos;re selective</h2>
            <p className="vendor-paragraph">
              Every contractor on HiHQ passes our 20-point vetting — trade licence, public liability cover, and
              three reference calls to recent clients. If we wouldn&apos;t recommend them to our own families, they
              don&apos;t list. That&apos;s why we&apos;d rather take an extra week than rush a {service.short} onto the
              platform.
            </p>
          </div>

          {/* FORM CARD */}
          <aside className="form-card form-card-sticky" data-testid="coming-soon-form">
            <div className="form-card-head">
              <h3 className="form-card-title">Leave your details</h3>
              <p className="form-card-sub">We&apos;ll match you with the verified pro the moment they go live.</p>
            </div>

            {state === "success" ? (
              <div className="form-success" data-testid="form-success">
                <div className="form-success-tick"><Check className="w-5 h-5" /></div>
                <h4>Details received.</h4>
                <p>You&apos;re at the top of the queue. We&apos;ll be in touch as soon as the {service.short} is live.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="form-fields" noValidate>
                <label className="field">
                  <span className="field-label">Full name</span>
                  <Input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`field-input ${errors.name ? "is-error" : ""}`}
                    placeholder="Your name"
                    data-testid="form-name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Phone number</span>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={`field-input ${errors.phone ? "is-error" : ""}`}
                    placeholder="082 123 4567"
                    data-testid="form-phone"
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Email <span className="field-optional">(optional)</span></span>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="field-input"
                    placeholder="you@email.co.za"
                    data-testid="form-email"
                  />
                </label>

                <label className="field">
                  <span className="field-label">Tell us about your project</span>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="field-input field-textarea"
                    placeholder={`Briefly describe the ${service.name.toLowerCase()} work you need…`}
                    data-testid="form-message"
                  />
                </label>

                <Button type="submit" disabled={state === "loading"} className="btn-primary btn-primary-green w-full form-submit" data-testid="form-submit">
                  {state === "loading" ? "Sending…" : "Send my details"} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <p className="form-note">Free. No obligation. No spam.</p>
              </form>
            )}
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const VendorView = ({ vendor }) => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [state, setState] = useState("idle");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setState("loading");
    setTimeout(() => setState("success"), 700);
  };

  return (
    <div className="hihq-root" data-testid={`vendor-${vendor.slug}`}>
      <Header />

      <section className="vendor-hero" data-testid="vendor-hero">
        <div className="hihq-container vendor-hero-inner vendor-hero-grid">
          <div className="vendor-hero-text">
            <Link to="/services" className="back-link">← Back to services</Link>
            <div className="vendor-category-pill">{vendor.category}</div>
            <h1 className="page-title vendor-name">{vendor.name}</h1>
            <p className="vendor-tagline">{vendor.tagline}</p>
            <div className="vendor-meta-row vendor-meta-large">
              <span className="vendor-rating">
                <Star className="w-4 h-4" fill="#AECB6D" stroke="#AECB6D" />
                <strong>{vendor.rating.toFixed(1)}</strong>
                <span className="muted"> · {vendor.reviews} review{vendor.reviews === 1 ? "" : "s"}</span>
              </span>
              <span className="vendor-area"><MapPin className="w-4 h-4" /> {vendor.area}</span>
              <span className="verified-chip"><ShieldCheck className="w-4 h-4" /> HiHQ Verified</span>
            </div>
          </div>
          <div className="vendor-hero-photo">
            <img src={vendor.photo} alt={vendor.name} />
          </div>
        </div>
      </section>

      <section className="vendor-body" data-testid="vendor-body">
        <div className="hihq-container vendor-body-grid">
          <div className="vendor-content">
            <h2 className="vendor-section-title">About {vendor.name}</h2>
            <p className="vendor-paragraph">{vendor.description}</p>

            <h2 className="vendor-section-title">Services offered</h2>
            <ul className="vendor-list">
              {vendor.services.map((s) => (
                <li key={s}><Check className="w-4 h-4" /> {s}</li>
              ))}
            </ul>

            <h2 className="vendor-section-title">Verified credentials</h2>
            <div className="cred-grid">
              <div className="cred-item"><ShieldCheck className="w-5 h-5" /> Trade licence verified</div>
              <div className="cred-item"><ShieldCheck className="w-5 h-5" /> Public liability insurance active</div>
              <div className="cred-item"><ShieldCheck className="w-5 h-5" /> 3 client references checked</div>
              <div className="cred-item"><ShieldCheck className="w-5 h-5" /> Workmanship guarantee</div>
            </div>

            <h2 className="vendor-section-title">What homeowners are saying</h2>
            <div className="review-card">
              <div className="review-stars">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4" fill="#AECB6D" stroke="#AECB6D" />)}
              </div>
              <p className="review-text">
                Professional, on time, neat. Exactly what you want from a {vendor.category.toLowerCase()}{" "}
                contractor in Centurion.
              </p>
              <div className="review-by"><strong>Verified homeowner</strong> · {vendor.area}</div>
            </div>
          </div>

          {/* STICKY CALLBACK FORM */}
          <aside className="form-card form-card-sticky" data-testid="vendor-callback">
            <div className="form-card-head">
              <h3 className="form-card-title">Request a callback</h3>
              <p className="form-card-sub">
                Your details go straight to {vendor.name}. HiHQ steps out — no middleman, no spam.
              </p>
            </div>

            {state === "success" ? (
              <div className="form-success" data-testid="callback-success">
                <div className="form-success-tick"><Check className="w-5 h-5" /></div>
                <h4>Details sent.</h4>
                <p>{vendor.name} will contact you directly to arrange a visit.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="form-fields" noValidate>
                <label className="field">
                  <span className="field-label">Full name</span>
                  <Input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`field-input ${errors.name ? "is-error" : ""}`}
                    placeholder="Your name"
                    data-testid="callback-name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Phone number</span>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={`field-input ${errors.phone ? "is-error" : ""}`}
                    placeholder="082 123 4567"
                    data-testid="callback-phone"
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Tell us about your project</span>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="field-input field-textarea"
                    placeholder={`What needs ${vendor.category.toLowerCase()} attention?`}
                    data-testid="callback-message"
                  />
                </label>

                <Button type="submit" disabled={state === "loading"} className="btn-primary btn-primary-green w-full form-submit" data-testid="callback-submit">
                  {state === "loading" ? "Sending…" : "Send my details"} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <p className="form-note">Free. No obligation. Direct to {vendor.name}.</p>
              </form>
            )}

            <div className="form-card-foot">
              <a href={CONTACT.phoneHref} className="form-card-foot-link"><Phone className="w-4 h-4" /> {CONTACT.phone}</a>
              <a href={CONTACT.emailHref} className="form-card-foot-link"><Mail className="w-4 h-4" /> Email HiHQ</a>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const vendor = VENDORS.find((v) => v.slug === slug);
  if (vendor) return <VendorView vendor={vendor} />;
  return <ComingSoonView slug={slug} />;
};

export default ServiceDetail;
