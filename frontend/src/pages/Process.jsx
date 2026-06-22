import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, X as XIcon, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HouseMark } from "../components/HiHQIcons";
import "../styles/Home.css";
import "../styles/Pages.css";

const STEPS = [
  {
    n: "01",
    kicker: "Search by",
    title: "Service",
    desc:
      "Start with what you need — a tree that needs to come down, a leaking pipe, or a total room renovation. Use our trade-specific filters to see only the verified contractors available in Centurion, Pretoria and surrounding areas. No noise, just experts.",
    bullets: ["Tree felling & palm trimming", "Plumbing, tiling & painting", "Pest control & building work", "Irrigation & garden services"],
  },
  {
    n: "02",
    kicker: "Compare &",
    title: "Real credentials",
    desc:
      "Each contractor has a dedicated profile. We don't hide the details. View verified trade qualifications, active insurance status and project galleries. Read reviews from local homeowners we have personally checked for authenticity.",
    bullets: ["Browse by service category", "Read genuine, verified reviews", "See past project photos", "Pick a specific pro, or let us match you"],
  },
  {
    n: "03",
    kicker: "Direct",
    title: "Connection",
    desc:
      "Fill in the brief enquiry form on the contractor's profile or send us a message on the contact page. Your details go straight to them. No phone tag, no waiting rooms, and no hidden commission fees added to your quote.",
    bullets: ["Takes under a minute: name, number, what you need", "Goes straight to the contractor — no inbox delays on our side", "No obligation: free to submit, no hidden charges"],
  },
  {
    n: "04",
    kicker: "The professional",
    title: "Follow-up",
    desc:
      "The contractor contacts you directly to schedule a visit or provide a preliminary quote. Once the job is done, you leave a review on their profile to help the next homeowner make an informed decision. This is how we keep the standard high for everyone in Gauteng.",
    bullets: ["Contractor calls within hours, not days", "Visit arranged on your schedule", "Job done, then you leave a verified review"],
  },
];

const IS = [
  "A free directory of verified home service contractors",
  "A trusted place to find professionals in Gauteng",
  "A platform that passes your details to the right person",
  "A way to read real reviews before making a decision",
];

const IS_NOT = [
  "A contractor (we don't do any of the work)",
  "An agency that manages your project for you",
  "A quote comparison service with hidden platform fees",
  "A middleman that stays involved after connecting you",
];

const Process = () => (
  <div className="hihq-root" data-testid="process-root">
    <Header />

    {/* HERO */}
    <section className="page-hero" data-testid="process-hero">
      <HouseMark className="hero-watermark" aria-hidden="true" />
      <div className="hihq-container page-hero-inner">
        <div className="eyebrow"><span className="eyebrow-dot" /> Find. Review. Request. Done.</div>
        <h1 className="page-title">
          We don&apos;t do the work. <em>We find who does.</em>
        </h1>
        <p className="page-lede">
          HiHQ is a free platform that connects Gauteng homeowners directly with verified, trusted contractors.
          Search, pick, submit. They come to you.
        </p>
      </div>
    </section>

    {/* STEPS — large editorial blocks */}
    <section className="process-steps" data-testid="process-steps">
      <div className="hihq-container">
        {STEPS.map((s, i) => (
          <article key={s.n} className={`process-step ${i % 2 ? "flip" : ""}`} data-testid={`process-step-${i + 1}`}>
            <div className="process-step-num">{s.n}</div>
            <div className="process-step-content">
              <div className="kicker">{s.kicker}</div>
              <h2 className="process-step-title">{s.title}</h2>
              <p className="process-step-desc">{s.desc}</p>
              <ul className="process-step-bullets">
                {s.bullets.map((b) => (
                  <li key={b}><Check className="w-4 h-4" /> {b}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* TRANSPARENCY — is / is not */}
    <section className="transparent" data-testid="process-transparent">
      <div className="hihq-container">
        <div className="section-head">
          <div>
            <div className="kicker">Transparent by design</div>
            <h2 className="section-title">What HiHQ <em>is</em> — and <em>isn&apos;t.</em></h2>
          </div>
          <p className="section-lede">
            A useful platform is only useful if you know exactly what it does. So here it is in plain language.
          </p>
        </div>

        <div className="transparent-grid">
          <div className="transparent-col transparent-yes">
            <h3>HiHQ is…</h3>
            <ul>
              {IS.map((s) => (
                <li key={s}><span className="tick-square is-yes"><Check className="w-3.5 h-3.5" /></span> {s}</li>
              ))}
            </ul>
          </div>
          <div className="transparent-col transparent-no">
            <h3>HiHQ is not…</h3>
            <ul>
              {IS_NOT.map((s) => (
                <li key={s}><span className="tick-square is-no"><XIcon className="w-3.5 h-3.5" /></span> {s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="cta" data-testid="process-cta">
      <div className="hihq-container cta-inner-simple">
        <div className="cta-text">
          <h2 className="cta-title">Ready to find your <em>perfect contractor?</em></h2>
          <p className="cta-sub">Browse verified professionals and get in touch directly. Free for homeowners, always.</p>
          <div className="cta-actions">
            <Link to="/services"><Button className="btn-dark">Browse Contractors <ArrowRight className="w-4 h-4 ml-1.5" /></Button></Link>
            <Link to="/about"><Button variant="outline" className="btn-ghost-dark">Learn about HiHQ</Button></Link>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Process;
