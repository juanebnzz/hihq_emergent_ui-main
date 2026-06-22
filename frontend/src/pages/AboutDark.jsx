import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "../components/ui/button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HouseMark, VerifiedIcon, DirectIcon, LocalIcon } from "../components/HiHQIcons";
import "../styles/Home.css";
import "../styles/Pages.css";
import "../styles/DarkVariant.css";

const VALUES = [
  {
    Icon: VerifiedIcon,
    title: "We vet, or they don't list.",
    desc:
      "No self-registration, no pay-to-play listings. Every contractor goes through manual licence checks, insurance verification, and a review of their actual work history before we approve them.",
  },
  {
    Icon: DirectIcon,
    title: "Honest reviews, always.",
    desc:
      "We don't filter negative reviews or allow contractors to respond with spin. Real homeowners, real experiences. Consistent bad feedback means they come off the platform. Simple.",
  },
  {
    Icon: LocalIcon,
    title: "Local is the point.",
    desc:
      "We're not trying to be a national platform. We're focused on Centurion and Gauteng because knowing the area, the distances, the suburbs and the local pricing norms actually matters.",
  },
];

const STEPS = [
  { n: "01", title: "Search the service you need", desc: "Browse by category or search directly. See every verified contractor available in Gauteng for that job." },
  { n: "02", title: "Read reviews & choose", desc: "Read real reviews, see past work, and pick a specific contractor — or just select the service and we'll match you." },
  { n: "03", title: "Submit your details", desc: "Fill in the short form with your name, number, and what you need. HiHQ passes it straight to the contractor." },
  { n: "04", title: "They contact you directly", desc: "The contractor calls to schedule a visit. No middlemen, no markups. Just the right professional for your job." },
];

const HOME_BENEFITS = [
  { title: "No more guesswork", desc: "Every contractor is screened, licensed and insured before they appear on our platform." },
  { title: "See the real work", desc: "Browse actual project photos, read genuine reviews, and compare contractors without pressure." },
  { title: "Fast, direct contact", desc: "No middleman quoting system. Contact the contractor directly and get a response same day." },
  { title: "Backed by our guarantee", desc: "All contractors work to professional standards. If something's wrong, we're in your corner." },
];

const CONTRACTOR_BENEFITS = [
  { title: "Leads that are actually serious", desc: "Homeowners on HiHQ are actively looking for help. No tyre-kickers, no price-shopping for sport." },
  { title: "Your own professional profile", desc: "Showcase your work, your credentials and your reviews. Build a presence that sells for you 24 hours a day." },
  { title: "Stand out from the crowd", desc: "Being HiHQ-verified tells homeowners you've passed a real check, not just paid for a spot on a directory." },
  { title: "Reviews that build reputation", desc: "Every completed job is an opportunity to earn a verified review that stays on your profile permanently." },
];

const AboutDark = () => (
  <div className="hihq-root dark-variant" data-testid="about-root">
    <Header />

    {/* HERO */}
    <section className="page-hero" data-testid="about-hero">
      <HouseMark className="hero-watermark" aria-hidden="true" />
      <div className="hihq-container page-hero-inner">
        <div className="eyebrow"><span className="eyebrow-dot" /> Our story</div>
        <h1 className="page-title">
          Built on one simple <em>frustration.</em>
        </h1>
        <p className="page-lede">
          The only directory in Gauteng that manually vets every contractor for licences, insurance and past
          performance. Find a pro you can actually trust.
        </p>
        <ul className="trust-row">
          <li><span className="tick" /> Every contractor personally vetted</li>
          <li><span className="tick" /> Serving Centurion &amp; Gauteng</li>
          <li><span className="tick" /> 4.9 average rating</li>
        </ul>
      </div>
    </section>

    {/* PULL QUOTE */}
    <section className="pull-quote" data-testid="about-quote">
      <div className="hihq-container">
        <blockquote>
          We got burned by an unlicensed contractor. So did our neighbours. So we stopped complaining and built
          the platform we wished existed.
        </blockquote>
        <div className="pull-quote-by">— The HiHQ Team, Centurion</div>
      </div>
    </section>

    {/* STORY */}
    <section className="story" data-testid="about-story">
      <div className="hihq-container story-inner">
        <div className="story-left">
          <div className="kicker">Gauteng-based &amp; locally owned</div>
          <h2 className="section-title">We live here. We use these services too.</h2>
        </div>
        <div className="story-right">
          <p>
            HiHQ was born from a frustration most Gauteng homeowners know well: you need a reliable plumber,
            builder or electrician, and you have no idea who to trust. Word of mouth only gets you so far, and
            online directories are often just lists of whoever paid for an ad.
          </p>
          <p>
            In 2026 we decided to fix it. We didn&apos;t want another generic listing site. We wanted a platform built
            on three non-negotiables: every contractor is personally vetted before they list, we manually verify
            trade licences and insurance, and we call three previous clients to confirm their track record. If we
            wouldn&apos;t feel comfortable recommending them to our own families, they don&apos;t make the cut.
          </p>
          <p>
            Today, HiHQ is Gauteng&apos;s trusted bridge between homeowners and the top 5% of local professionals.
            We&apos;re proudly local, entirely independent, and focused on one thing: making sure the right people get
            the job done.
          </p>
          <Link to="/process" className="text-link" data-testid="about-process-link">
            See how our vetting process works <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* VALUES */}
    <section className="why-band" data-testid="about-values">
      <div className="hihq-container">
        <div className="why-head">
          <div className="kicker on-dark">What we stand for</div>
          <h2 className="section-title on-dark">
            Not a mission statement written by committee. <em>These shape every approval.</em>
          </h2>
        </div>
        <div className="why-grid why-grid-3">
          {VALUES.map(({ Icon, title, desc }) => (
            <div key={title} className="why-card" data-testid={`about-value-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <div className="why-icon"><Icon /></div>
              <h3 className="why-title">{title}</h3>
              <p className="why-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* BOTH SIDES */}
    <section className="both-sides" data-testid="about-both-sides">
      <div className="hihq-container">
        <div className="section-head">
          <div>
            <div className="kicker">Built for both sides of the job</div>
            <h2 className="section-title">Hiring or being hired, <em>HiHQ keeps it straight.</em></h2>
          </div>
          <p className="section-lede">
            Two audiences, one standard. The work either gets done properly or it doesn&apos;t happen.
          </p>
        </div>

        <div className="two-col-cards">
          <div className="benefit-block">
            <div className="benefit-tag">For Homeowners</div>
            <ul className="benefit-list">
              {HOME_BENEFITS.map((b) => (
                <li key={b.title} data-testid={`home-benefit-${b.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  <div className="benefit-title">{b.title}</div>
                  <div className="benefit-desc">{b.desc}</div>
                </li>
              ))}
            </ul>
            <Link to="/services" className="block-cta">
              Browse Contractors <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="benefit-block benefit-block-alt">
            <div className="benefit-tag">For Contractors</div>
            <ul className="benefit-list">
              {CONTRACTOR_BENEFITS.map((b) => (
                <li key={b.title} data-testid={`pro-benefit-${b.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  <div className="benefit-title">{b.title}</div>
                  <div className="benefit-desc">{b.desc}</div>
                </li>
              ))}
            </ul>
            <Link to="/list-business" className="block-cta">
              List Your Business <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* HOW IT WORKS */}
    <section className="how" data-testid="about-how">
      <div className="hihq-container">
        <div className="how-head">
          <div className="kicker">How it works</div>
          <h2 className="section-title">Four steps from problem to professional on-site.</h2>
        </div>
        <ol className="how-grid how-grid-4">
          {STEPS.map(({ n, title, desc }, i) => (
            <li key={n} className="how-step" data-testid={`about-step-${i + 1}`}>
              <div className="how-num">{n}</div>
              <h3 className="how-title">{title}</h3>
              <p className="how-desc">{desc}</p>
            </li>
          ))}
        </ol>
        <div className="how-foot">
          <Link to="/process" className="text-link">See the full process <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="cta" data-testid="about-cta">
      <div className="hihq-container cta-inner-simple">
        <div className="cta-text">
          <h2 className="cta-title">Ready to <em>get started?</em></h2>
          <p className="cta-sub">Whether you need a contractor or want to join our network, we&apos;re here to help.</p>
          <div className="cta-actions">
            <Link to="/services"><Button className="btn-dark">Find a contractor <ArrowRight className="w-4 h-4 ml-1.5" /></Button></Link>
            <Link to="/list-business"><Button variant="outline" className="btn-ghost-dark">List your business</Button></Link>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default AboutDark;
