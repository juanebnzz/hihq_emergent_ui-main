import React, { useState } from "react";
import { Phone, Mail, ArrowRight, Check, Plus, Minus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HouseMark } from "../components/HiHQIcons";
import { CONTACT } from "../data/site";
import "../styles/Home.css";
import "../styles/Pages.css";

const FAQ = [
  {
    q: "How quickly will I hear back after contacting you?",
    a: "We respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly on " + CONTACT.phone + ".",
  },
  {
    q: "Do you charge homeowners for using your service?",
    a: "No, our service is completely free for homeowners. We only charge contractors a once-off listing fee and a small monthly subscription to join our platform.",
  },
  {
    q: "What areas do you serve?",
    a: "We primarily serve Centurion, Pretoria, Midrand and surrounding areas in Gauteng. See the full service area list above for complete coverage.",
  },
  {
    q: "How do you verify your contractors?",
    a: "All contractors undergo a thorough 20-point verification process — trade licence checks, public liability insurance verification, and three client reference calls before being listed.",
  },
  {
    q: "Can I request a specific contractor?",
    a: "Yes. If you've seen a specific contractor on our platform, contact them directly through their profile page or mention them in your inquiry.",
  },
];

const Accordion = ({ items }) => {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion" data-testid="contact-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`acc-item ${isOpen ? "is-open" : ""}`} data-testid={`faq-item-${i}`}>
            <button
              type="button"
              className="acc-trigger"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              data-testid={`faq-trigger-${i}`}
            >
              <span>{it.q}</span>
              <span className="acc-icon">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <div className="acc-panel">
              <p>{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    iAm: "", serviceNeeded: "", message: "",
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.iAm) e.iAm = "Please select";
    if (!form.message.trim()) e.message = "Please tell us how we can help";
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
    <div className="hihq-root" data-testid="contact-root">
      <Header />

      {/* HERO */}
      <section className="page-hero" data-testid="contact-hero">
        <HouseMark className="hero-watermark" aria-hidden="true" />
        <div className="hihq-container page-hero-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> Get in touch</div>
          <h1 className="page-title">We&apos;re here to <em>help you.</em></h1>
          <p className="page-lede">
            Whether you&apos;re a homeowner looking for trusted contractors or a business wanting to join our platform,
            we&apos;re ready to help.
          </p>

          <div className="contact-quick">
            <a href={CONTACT.phoneHref} className="contact-quick-card" data-testid="contact-phone">
              <div className="cq-icon"><Phone className="w-5 h-5" /></div>
              <div>
                <div className="cq-label">Call us</div>
                <div className="cq-value">{CONTACT.phone}</div>
              </div>
            </a>
            <a href={CONTACT.emailHref} className="contact-quick-card" data-testid="contact-email">
              <div className="cq-icon"><Mail className="w-5 h-5" /></div>
              <div>
                <div className="cq-label">Email us</div>
                <div className="cq-value">{CONTACT.email}</div>
              </div>
            </a>
            <a href="#contact-form" className="contact-quick-card contact-quick-cta" data-testid="contact-jump">
              <div className="cq-icon cq-icon-green"><ArrowRight className="w-5 h-5" /></div>
              <div>
                <div className="cq-label">Or</div>
                <div className="cq-value">Send a message</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT BODY */}
      <section className="vendor-body" id="contact-form" data-testid="contact-body">
        <div className="hihq-container vendor-body-grid">
          {/* LEFT — info */}
          <div className="vendor-content">
            <div className="kicker">Get in touch with our team</div>
            <h2 className="vendor-section-title vendor-section-title-large">
              We serve homeowners across Gauteng <em>with trusted, verified contractors.</em>
            </h2>
            <p className="vendor-paragraph">
              Reach out through any of the contact methods above and we&apos;ll respond within 24 hours.
            </p>

            <div className="contact-info-grid">
              <div>
                <h4 className="info-h4">Business hours</h4>
                <ul className="info-list">
                  {CONTACT.hours.map((h) => (
                    <li key={h.day}><strong>{h.day}</strong><span>{h.time}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="info-h4">Service areas</h4>
                <ul className="area-list">
                  {CONTACT.areas.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="vendor-section-title">Frequently asked <em>questions</em></h2>
            <p className="vendor-paragraph">Quick answers to common questions about HiHQ services.</p>
            <Accordion items={FAQ} />
          </div>

          {/* RIGHT — sticky form */}
          <aside className="form-card form-card-sticky" data-testid="contact-form-card">
            <div className="form-card-head">
              <h3 className="form-card-title">Send us a message</h3>
              <p className="form-card-sub">We&apos;ll respond within 24 hours during business days.</p>
            </div>

            {state === "success" ? (
              <div className="form-success" data-testid="contact-success">
                <div className="form-success-tick"><Check className="w-5 h-5" /></div>
                <h4>Message sent.</h4>
                <p>We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="form-fields" noValidate>
                <div className="field-row">
                  <label className="field">
                    <span className="field-label">First name *</span>
                    <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={`field-input ${errors.firstName ? "is-error" : ""}`} data-testid="contact-first-name" />
                    {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Last name</span>
                    <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="field-input" data-testid="contact-last-name" />
                  </label>
                </div>

                <label className="field">
                  <span className="field-label">Email *</span>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`field-input ${errors.email ? "is-error" : ""}`} data-testid="contact-email-input" />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Phone *</span>
                  <Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="082 123 4567" className={`field-input ${errors.phone ? "is-error" : ""}`} data-testid="contact-phone-input" />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </label>

                <label className="field">
                  <span className="field-label">I am a… *</span>
                  <select value={form.iAm} onChange={(e) => setForm({ ...form, iAm: e.target.value })} className={`field-input field-select ${errors.iAm ? "is-error" : ""}`} data-testid="contact-iam">
                    <option value="">Please select…</option>
                    <option>Homeowner looking for services</option>
                    <option>Business wanting to join</option>
                    <option>Other inquiry</option>
                  </select>
                  {errors.iAm && <span className="field-error">{errors.iAm}</span>}
                </label>

                <label className="field">
                  <span className="field-label">Service needed</span>
                  <Input value={form.serviceNeeded} onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })} placeholder="e.g. plumbing, palm trimming" className="field-input" data-testid="contact-service" />
                </label>

                <label className="field">
                  <span className="field-label">How can we help? *</span>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`field-input field-textarea ${errors.message ? "is-error" : ""}`} data-testid="contact-message" />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </label>

                <Button type="submit" disabled={state === "loading"} className="btn-primary btn-primary-green w-full form-submit" data-testid="contact-submit">
                  {state === "loading" ? "Sending…" : "Send message"} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <p className="form-note">Your information is secure and will never be shared.</p>
              </form>
            )}
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
