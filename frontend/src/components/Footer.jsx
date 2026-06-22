import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { FOOTER_LOGO } from "../data/site";

const Footer = () => {
  return (
    <footer className="footer" data-testid="site-footer">
      <div className="hihq-container footer-inner">
        <div className="footer-brand">
          <img src={FOOTER_LOGO} alt="HiHQ — Home Improvement Headquarters" className="footer-logo" />
          <p className="footer-blurb">
            Gauteng&apos;s home services marketplace. Verified contractors, direct contact, free for homeowners.
          </p>
          <div className="footer-contact">
            <Phone className="w-4 h-4" /> <span>Centurion · Pretoria · Johannesburg</span>
          </div>
        </div>

        <div className="footer-cols">
          <div>
            <h4>Services</h4>
            <Link to="/services/bitworx-pest-control">Pest Control</Link>
            <Link to="/services/centurion-tree-fellers">Tree Felling</Link>
            <Link to="/services/plumbing">Plumbing</Link>
            <Link to="/services/cqf-projects">Extensions &amp; Revamps</Link>
            <Link to="/services">Browse all 30+</Link>
          </div>
          <div>
            <h4>HiHQ</h4>
            <Link to="/process">Process</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>For Contractors</h4>
            <Link to="/list-business">List your business</Link>
            <Link to="/process">Verification</Link>
            <Link to="/about">Why HiHQ</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#popia">POPIA</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="hihq-container footer-bottom-inner">
          <span>© {new Date().getFullYear()} HiHQ — Home Improvement Headquarters. Proudly South African.</span>
          <span className="footer-meta">Made for Gauteng homeowners.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
