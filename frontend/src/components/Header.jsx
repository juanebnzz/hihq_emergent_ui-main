import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { HEADER_LOGO_LIGHT, NAV_ITEMS } from "../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logo = HEADER_LOGO_LIGHT;

  return (
    <header className={`hihq-header ${scrolled ? "is-scrolled" : ""}`} data-testid="site-header">
      <div className="hihq-container header-inner">
        <Link to="/" className="logo-link" data-testid="logo-link" aria-label="HiHQ home">
          <img src={logo} alt="HiHQ — Home Improvement Headquarters" className="logo-img" />
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          {NAV_ITEMS.map((n) => (
            <NavLink
              key={n.href}
              to={n.href}
              className={({ isActive }) => (isActive ? "is-active" : "")}
              data-testid={`nav-${n.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/dark" className="dark-version-link version-link-dark-only" data-testid="header-dark-version">
            Dark Version
          </Link>
          <Link to="/" className="dark-version-link version-link-light-only" data-testid="header-light-version">
            Light Version
          </Link>
          <Link to="/contact" data-testid="header-cta-contact">
            <Button className="btn-primary btn-primary-green">Contact Us</Button>
          </Link>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="mobile-drawer" data-testid="mobile-drawer">
          {NAV_ITEMS.map((n) => (
            <Link key={n.href} to={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link to="/dark" onClick={() => setOpen(false)} className="mobile-dark-link version-link-dark-only">
            Dark Version
          </Link>
          <Link to="/" onClick={() => setOpen(false)} className="mobile-dark-link version-link-light-only">
            Light Version
          </Link>
          <Link to="/contact" onClick={() => setOpen(false)}>
            <Button className="btn-primary btn-primary-green w-full" data-testid="mobile-cta-contact">
              Contact Us
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
