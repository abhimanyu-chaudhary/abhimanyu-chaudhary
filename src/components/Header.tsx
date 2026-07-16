"use client";

import React, { useEffect, useState } from "react";
import { Cpu, Wifi, Activity, Menu, X, Radio } from "lucide-react";

export default function Header() {
  const [uptime, setUptime] = useState("00:00:00");
  const [cpuLoad, setCpuLoad] = useState(12);
  const [networkPing, setNetworkPing] = useState(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Telemetry simulation
  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const secs = String(seconds % 60).padStart(2, "0");
      setUptime(`${hrs}:${mins}:${secs}`);

      setCpuLoad(Math.floor(8 + Math.random() * 15));
      setNetworkPing(Math.floor(18 + Math.random() * 12));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Scroll active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills-section", "experience-section", "education-section", "contact-section"];
      const scrollPos = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (section: string, command: string) => {
    setMobileOpen(false);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }

    // Pipe command to terminal
    const event = new CustomEvent("trigger-terminal-command", { detail: command });
    window.dispatchEvent(event);
  };

  const getLinkClass = (sectionId: string) => {
    return `nav-link ${activeSection === sectionId ? "nav-link-active" : ""}`;
  };

  return (
    <>
      <header className="header-floating">
        
        {/* Brand/Logo */}
        <div 
          onClick={() => handleNavClick("hero", "clear")}
          style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
        >
          <Cpu style={{ width: "20px", height: "20px", color: "var(--neon-green)" }} />
          <span 
            className="text-glow-cyan"
            style={{
              fontFamily: "var(--font-hud)",
              fontWeight: 900,
              fontSize: "13px",
              letterSpacing: "0.15em",
              color: "#fff",
            }}
          >
            ABHIMANYU<span style={{ color: "var(--neon-green)" }}>.DEV</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="nav-desktop">
          <button onClick={() => handleNavClick("skills-section", "skills")} className={getLinkClass("skills-section")}>
            Skills
          </button>
          <button onClick={() => handleNavClick("experience-section", "work")} className={getLinkClass("experience-section")}>
            Work
          </button>
          <button onClick={() => handleNavClick("education-section", "education")} className={getLinkClass("education-section")}>
            Education
          </button>
          <button onClick={() => handleNavClick("contact-section", "contact")} className={getLinkClass("contact-section")}>
            Contact
          </button>
        </nav>

        {/* HUD Telemetry Panel */}
        <div className="telemetry-desktop">
          <div>
            <span style={{ color: "var(--neon-cyan)" }}>[UPTIME]</span> {uptime}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Activity style={{ width: "12px", height: "12px", color: "var(--neon-green)" }} />
            <span style={{ color: "var(--neon-green)" }}>CPU {cpuLoad}%</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Radio style={{ width: "12px", height: "12px", color: "var(--neon-cyan)", animation: "pulse 1.5s infinite" }} />
            <span>PING {networkPing}MS</span>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="mobile-controls">
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
            <Wifi style={{ width: "12px", height: "12px", color: "var(--neon-green)" }} />
            <span style={{ color: "var(--neon-green)" }}>ONLINE</span>
          </div>
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--neon-cyan)" }}
          >
            {mobileOpen ? <X style={{ width: "22px", height: "22px" }} /> : <Menu style={{ width: "22px", height: "22px" }} />}
          </button>
        </div>

      </header>

      {/* Mobile navigation overlay drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(0, 229, 255, 0.15)", paddingBottom: "12px" }}>
            <span style={{ fontFamily: "var(--font-hud)", fontSize: "12px", color: "var(--neon-cyan)" }}>// NAVIGATION_CORE</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--neon-green)" }}>[UPTIME: {uptime}]</span>
          </div>
          <button 
            onClick={() => handleNavClick("skills-section", "skills")} 
            className="cyber-btn"
            style={{ textAlign: "left", width: "100%", justifyContent: "flex-start", clipPath: "none" }}
          >
            &gt; SKILLS INDEX
          </button>
          <button 
            onClick={() => handleNavClick("experience-section", "work")} 
            className="cyber-btn"
            style={{ textAlign: "left", width: "100%", justifyContent: "flex-start", clipPath: "none" }}
          >
            &gt; CAREER LOG
          </button>
          <button 
            onClick={() => handleNavClick("education-section", "education")} 
            className="cyber-btn"
            style={{ textAlign: "left", width: "100%", justifyContent: "flex-start", clipPath: "none" }}
          >
            &gt; ACADEMIC ARCHIVE
          </button>
          <button 
            onClick={() => handleNavClick("contact-section", "contact")} 
            className="cyber-btn cyber-btn-green"
            style={{ textAlign: "left", width: "100%", justifyContent: "flex-start", clipPath: "none" }}
          >
            &gt; SECURE CHANNEL
          </button>
        </div>
      )}
    </>
  );
}
