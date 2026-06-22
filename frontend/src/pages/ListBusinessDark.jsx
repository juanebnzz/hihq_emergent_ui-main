import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HouseMark } from "../components/HiHQIcons";
import "../styles/Home.css";
import "../styles/Pages.css";
import "../styles/DarkVariant.css";

const BENEFITS = [
  {
    title: "Qualified leads",
    desc: "Stop wasting time on R50 quotes. We attract serious homeowners in Centurion and Pretoria who value quality workmanship over the lowest bid.",
  },
  {
    title: "Digital showcase & reputation",
    desc: "A high-conversion digital portfolio designed to sell your services 24/7. Host your verified reviews, past projects and credentials in one professional place that clients actually trust.",
  },
  {
    title: "Professional membership",
    desc: "Join a curated network of Gauteng's best. A yearly activation fee and monthly subscription keep our platform exclusive, our vetting strict, and your leads high-quality.",
  },
];

const STEPS = [
  { n: "01", title: "Application submission", desc: "Fill out your business profile. Our team immediately begins the verification process for your specific trade." },
  { n: "02", title: "The 20-point vetting", desc: "We verify your trade licences, public liability insurance, and call three recent client references to confirm your standards." },
  { n: "03", title: "Membership activation", desc: "Once approved, we build your showcase page. You pay the activation fee only after you've passed the vetting process." },
];

const REQUIREMENTS = [
  "Business name & description",
  "Service category & areas covered",
  "Valid licence & insurance documents (if required)",
  "Contact number & email address",
  "Photos of past work (required)",
];

const SERVICE_CATEGORIES = [
  "Tree Felling", "Palm Trimming", "Pest Control", "Plumbing", "Tiling",
  "Painting", "Building & Construction", "Irrigation", "Other",
];

const YEARS = ["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"];

const ListBusinessDark = () => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", businessName: "", category: "",
    areas: "", phone: "", email: "", years: "", description: "", agreed: false,
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.businessName.trim()) e.businessName = "Required";
    if (!form.category) e.category = "Select a category";
    if (!form.areas.trim()) e.areas = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    else if (!/^(\+?27|0)[ ]?\d{2}[ ]?\d{3}[ ]?\d{4}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Please enter a valid SA number (e.g. 082 123 4567)";
    if (!form.email.trim()) e.email = "Required";
    else if (/gmail|yahoo|hotmail|outlook/i.test(form.email))
      e.email = "Please use a business email address, not Gmail/Yahoo/Hotmail";
    if (!form.agreed) e.agreed = "Please confirm to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setState("loading");
    setTimeout(() => setState("success"), 800);
  };

  return (
    <div className="hihq-root dark-variant" data-testid="list-business-root">
      <Header />

      {/* HERO */}
      <section className="page-hero" data-testid="lb-hero">
        <HouseMark className="hero-watermark" aria-hidden="true" />
        <div className="hihq-container page-hero-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> For contractors &amp; service professionals</div>
          <h1 className="page-title">Grow your business <em>with the right clients.</em></h1>
          <p className="page-lede">
            Join HiHQ and get your business in front of thousands of homeowners across Centurion and Pretoria.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-band" data-testid="lb-benefits">
        <div className="hihq-container">
          <div className="benefits-grid">
            {BENEFITS.map((b) => (
              <div key={b.title} className="benefit-tile" data-testid={`lb-benefit-${b.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS AFTER */}
      <section className="lb-process" data-testid="lb-process">
        <div className="hihq-container">
          <div className="section-head">
            <div>
              <div className="kicker">After you apply</div>
              <h2 className="section-title">What happens <em>after you apply?</em></h2>
            </div>
            <p className="section-lede">
              We&apos;ll be in touch within 1–2 business days. No automated rejections — real humans review every
              application.
            </p>
          </div>
          <ol className="how-grid how-grid-3">
            {STEPS.map(({ n, title, desc }, i) => (
              <li key={n} className="how-step" data-testid={`lb-step-${i + 1}`}>
                <div className="how-num">{n}</div>
                <h3 className="how-title">{title}</h3>
                <p className="how-desc">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FORM + REQUIREMENTS */}
      <section className="vendor-body" data-testid="lb-form-section">
        <div className="hihq-container vendor-body-grid">
          <div className="vendor-content">
            <h2 className="vendor-section-title">What you&apos;ll need to apply</h2>
            <ul className="vendor-list">
              {REQUIREMENTS.map((r) => (
                <li key={r}><Check className="w-4 h-4" /> {r}</li>
              ))}
            </ul>

            <div className="stat-strip">
              <div className="stat-item">
                <div className="stat-num"><em>30+</em></div>
                <div className="stat-label">Specialist trades</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">Verified</div>
                <div className="stat-label">Project readiness</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">4.9<Star className="w-4 h-4" fill="#AECB6D" stroke="#AECB6D" /></div>
                <div className="stat-label">Vetted score</div>
              </div>
            </div>
          </div>

          <aside className="form-card form-card-sticky" data-testid="lb-form">
            <div className="form-card-head">
              <h3 className="form-card-title">Apply to list your business</h3>
              <p className="form-card-sub">We&apos;ll be in touch within 1–2 business days.</p>
            </div>

            {state === "success" ? (
              <div className="form-success" data-testid="lb-success">
                <div className="form-success-tick"><Check className="w-5 h-5" /></div>
                <h4>Application received.</h4>
                <p>We&apos;ll review your details and get back to you within 1–2 business days.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="form-fields" noValidate>
                <div className="field-row">
                  <label className="field">
                    <span className="field-label">First name *</span>
                    <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={`field-input ${errors.firstName ? "is-error" : ""}`} data-testid="lb-first-name" />
                    {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Last name *</span>
                    <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className={`field-input ${errors.lastName ? "is-error" : ""}`} data-testid="lb-last-name" />
                    {errors.lastName && <span className="field-error">{errors.lastName}</span>}
                  </label>
                </div>

                <label className="field">
                  <span className="field-label">Business name *</span>
                  <Input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className={`field-input ${errors.businessName ? "is-error" : ""}`} data-testid="lb-biz-name" />
                  {errors.businessName && <span className="field-error">{errors.businessName}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Service category *</span>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`field-input field-select ${errors.category ? "is-error" : ""}`} data-testid="lb-category">
                    <option value="">Select your service…</option>
                    {SERVICE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  {errors.category && <span className="field-error">{errors.category}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Areas you cover *</span>
                  <Input value={form.areas} onChange={(e) => setForm({ ...form, areas: e.target.value })} placeholder="e.g. Centurion, Pretoria East" className={`field-input ${errors.areas ? "is-error" : ""}`} data-testid="lb-areas" />
                  {errors.areas && <span className="field-error">{errors.areas}</span>}
                </label>

                <div className="field-row">
                  <label className="field">
                    <span className="field-label">Phone *</span>
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="082 123 4567" className={`field-input ${errors.phone ? "is-error" : ""}`} data-testid="lb-phone" />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Email *</span>
                    <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@business.co.za" className={`field-input ${errors.email ? "is-error" : ""}`} data-testid="lb-email" />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </label>
                </div>

                <label className="field">
                  <span className="field-label">Years in business</span>
                  <select value={form.years} onChange={(e) => setForm({ ...form, years: e.target.value })} className="field-input field-select" data-testid="lb-years">
                    <option value="">Select…</option>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                </label>

                <label className="field">
                  <span className="field-label">Tell us about your business</span>
                  <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="field-input field-textarea" data-testid="lb-description" />
                </label>

                <label className={`field-checkbox ${errors.agreed ? "is-error" : ""}`} data-testid="lb-agree">
                  <input type="checkbox" checked={form.agreed} onChange={(e) => setForm({ ...form, agreed: e.target.checked })} />
                  <span>
                    I confirm that my business is licensed and insured, and I understand that HiHQ will verify my
                    credentials before publishing my profile. I acknowledge that a once-off listing fee applies.
                  </span>
                </label>
                {errors.agreed && <span className="field-error field-error-block">{errors.agreed}</span>}

                <Button type="submit" disabled={state === "loading"} className="btn-primary btn-primary-green w-full form-submit" data-testid="lb-submit">
                  {state === "loading" ? "Submitting…" : "Submit application"} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <p className="form-note">Your details are kept private and only used for verification purposes.</p>
              </form>
            )}
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" data-testid="lb-cta">
        <div className="hihq-container cta-inner-simple">
          <div className="cta-text">
            <h2 className="cta-title">Already a homeowner <em>looking for help?</em></h2>
            <p className="cta-sub">Browse our verified contractors and find the right professional for your project today.</p>
            <div className="cta-actions">
              <Link to="/services"><Button className="btn-dark">Browse Contractors <ArrowRight className="w-4 h-4 ml-1.5" /></Button></Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ListBusinessDark;
