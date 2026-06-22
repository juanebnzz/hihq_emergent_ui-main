import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";
import Home from "./Home";
import HomeDark from "./HomeDark";
import About from "./About";
import AboutDark from "./AboutDark";
import Contact from "./Contact";
import ContactDark from "./ContactDark";
import Services from "./Services";
import ServicesDark from "./ServicesDark";
import Process from "./Process";
import ProcessDark from "./ProcessDark";
import ListBusiness from "./ListBusiness";
import ListBusinessDark from "./ListBusinessDark";

const PAGES = [
  { label: "Home", Light: Home, Dark: HomeDark },
  { label: "About", Light: About, Dark: AboutDark },
  { label: "Services", Light: Services, Dark: ServicesDark },
  { label: "Contact", Light: Contact, Dark: ContactDark },
  { label: "Process", Light: Process, Dark: ProcessDark },
  { label: "List Business", Light: ListBusiness, Dark: ListBusinessDark },
];

const DesignComparison = () => {
  const [activeVersion, setActiveVersion] = useState("light");
  const [activePage, setActivePage] = useState(0);

  const page = PAGES[activePage];
  const ActiveComponent = activeVersion === "light" ? page.Light : page.Dark;

  return (
    <div style={styles.shell}>
      {/* ─── COMPARISON TOOLBAR ─── */}
      <div style={styles.toolbar}>
        <div style={styles.toolbarLeft}>
          <span style={styles.toolbarLabel}>Design Comparison</span>
          <span style={styles.toolbarDivider}>·</span>
          <span style={styles.toolbarSub}>HiHQ Website</span>
        </div>

        {/* Page picker */}
        <nav style={styles.pagePicker}>
          {PAGES.map((p, i) => (
            <button
              key={p.label}
              style={{
                ...styles.pageTab,
                ...(activePage === i ? styles.pageTabActive : {}),
              }}
              onClick={() => setActivePage(i)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        {/* Version toggle */}
        <div style={styles.versionToggle}>
          <button
            style={{
              ...styles.versionBtn,
              ...(activeVersion === "light" ? styles.versionBtnActive : {}),
            }}
            onClick={() => setActiveVersion("light")}
          >
            <Sun size={14} />
            Light Version
          </button>
          <button
            style={{
              ...styles.versionBtn,
              ...(activeVersion === "dark" ? styles.versionBtnActiveDark : {}),
            }}
            onClick={() => setActiveVersion("dark")}
          >
            <Moon size={14} />
            Dark Version
          </button>
        </div>
      </div>

      {/* ─── VERSION LABEL STRIP ─── */}
      <div
        style={{
          ...styles.versionStrip,
          ...(activeVersion === "dark" ? styles.versionStripDark : {}),
        }}
      >
        <span style={styles.versionStripBadge}>
          {activeVersion === "light" ? "Current Design" : "Dark Variant"}
        </span>
        <span style={styles.versionStripPage}>{page.label} page</span>
      </div>

      {/* ─── RENDERED PAGE ─── */}
      <div style={styles.canvas}>
        <ActiveComponent />
      </div>
    </div>
  );
};

const styles = {
  shell: {
    minHeight: "100vh",
    background: "#0D1117",
    display: "flex",
    flexDirection: "column",
  },

  toolbar: {
    position: "sticky",
    top: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    padding: "0 1.5rem",
    height: "52px",
    background: "#161B22",
    borderBottom: "1px solid #21262D",
    boxShadow: "0 1px 8px rgba(0,0,0,0.4)",
    flexWrap: "wrap",
  },

  toolbarLeft: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    flexShrink: 0,
  },

  toolbarLabel: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#E6EDF3",
    fontFamily: "system-ui, -apple-system, sans-serif",
    letterSpacing: "-0.01em",
  },

  toolbarDivider: {
    color: "#484F58",
    fontSize: "13px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },

  toolbarSub: {
    fontSize: "12px",
    color: "#7D8FA6",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },

  pagePicker: {
    display: "flex",
    gap: "2px",
    flex: 1,
    justifyContent: "center",
  },

  pageTab: {
    background: "transparent",
    border: "none",
    borderRadius: "6px",
    padding: "5px 12px",
    fontSize: "12px",
    fontWeight: 500,
    color: "#7D8FA6",
    cursor: "pointer",
    fontFamily: "system-ui, -apple-system, sans-serif",
    transition: "background 0.15s, color 0.15s",
    letterSpacing: "-0.01em",
  },

  pageTabActive: {
    background: "#21262D",
    color: "#E6EDF3",
  },

  versionToggle: {
    display: "flex",
    gap: "4px",
    background: "#0D1117",
    borderRadius: "8px",
    padding: "3px",
    border: "1px solid #21262D",
    flexShrink: 0,
  },

  versionBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "5px 14px",
    borderRadius: "6px",
    border: "none",
    background: "transparent",
    color: "#7D8FA6",
    fontSize: "12px",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "system-ui, -apple-system, sans-serif",
    transition: "background 0.15s, color 0.15s",
    letterSpacing: "-0.01em",
    whiteSpace: "nowrap",
  },

  versionBtnActive: {
    background: "#F8FAFC",
    color: "#0F1117",
  },

  versionBtnActiveDark: {
    background: "#1E2530",
    color: "#AECB6D",
    border: "1px solid #2A3442",
  },

  versionStrip: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.5rem 1.5rem",
    background: "#F8FAFC",
    borderBottom: "1px solid #E2E8F0",
    transition: "background 0.2s, border-color 0.2s",
  },

  versionStripDark: {
    background: "#0F1117",
    borderBottom: "1px solid #2A3442",
  },

  versionStripBadge: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    padding: "2px 8px",
    borderRadius: "4px",
    background: "#AECB6D",
    color: "#0F1117",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },

  versionStripPage: {
    fontSize: "12px",
    color: "#7D8FA6",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },

  canvas: {
    flex: 1,
    overflow: "auto",
  },
};

export default DesignComparison;
