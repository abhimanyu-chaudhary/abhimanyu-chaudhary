"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  Code,
  Terminal as TerminalIcon,
  Briefcase,
  GraduationCap,
  Mail,
  Linkedin,
  Phone,
  MapPin,
  ExternalLink,
  Send,
  Award
} from "lucide-react";
import Card from "@/components/Card";

// Dynamically load Three.js components to keep initial load speeds fast and prevent SSR reference errors
const HologramCube = dynamic(() => import("@/components/HologramCube"), {
  ssr: false,
  loading: () => (
    <div 
      className="flex-center border-glow-cyan"
      style={{
        height: "320px",
        background: "rgba(10, 10, 12, 0.6)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        color: "var(--neon-cyan)",
      }}
    >
      [LOADING_3D_CORE...]
    </div>
  ),
});

const DevTerminal = dynamic(() => import("@/components/DevTerminal"), {
  ssr: false,
  loading: () => (
    <div 
      className="flex-center border-glow-cyan"
      style={{
        height: "400px",
        background: "rgba(10, 10, 12, 0.6)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        color: "var(--neon-cyan)",
      }}
    >
      [LOADING_CLI_INTERFACE...]
    </div>
  ),
});

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const triggerTerminalCommand = (command: string) => {
    // Dispatch custom event to communicate with DevTerminal
    const event = new CustomEvent("trigger-terminal-command", { detail: command });
    window.dispatchEvent(event);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Simulate sending log to terminal
    triggerTerminalCommand("clear");
    setTimeout(() => {
      triggerTerminalCommand(
        `system_log --sender "${formData.name}" --email "${formData.email}" --msg "${formData.message}"`
      );
      // Wait a moment and then output contact info
      setTimeout(() => {
        const customEvent = new CustomEvent("trigger-terminal-command", {
          detail: "contact",
        });
        window.dispatchEvent(customEvent);
      }, 1500);
    }, 200);

    setFormSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="container space-y-xl relative" style={{ zIndex: 10 }}>
      
      {/* SECTION 1: HERO */}
      <section id="hero" className="hero-grid">
        
        {/* Hero Left Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className="status-badge" style={{ alignSelf: "flex-start" }}>
              <span className="status-ping"></span>
              PORTFOLIO ONLINE // V2.11
            </div>
            <h1 
              className="text-glow-cyan"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                color: "#fff",
              }}
            >
              ABHIMANYU <br />
              <span style={{ color: "var(--neon-cyan)" }}>CHAUDHARY</span>
            </h1>
            <p 
              className="text-glow-green"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--neon-green)",
                fontSize: "13px",
                fontWeight: "bold",
                letterSpacing: "0.1em",
              }}
            >
              &gt; WEB DEVELOPER & COMPUTER SCIENCE ENGINEER
            </p>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.6, maxWidth: "500px" }}>
            A software engineer specialized in building high-fidelity web applications, responsive architectures, and interactive digital interfaces. Experienced in React, Next.js, systems maintenance, risk management, and network supervising.
          </p>

          {/* Quick HUD Specs */}
          <div 
            className="flex-between"
            style={{
              borderTop: "1px solid rgba(0, 229, 255, 0.15)",
              borderBottom: "1px solid rgba(0, 229, 255, 0.15)",
              padding: "16px 0",
              maxWidth: "500px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
            }}
          >
            <div>
              <div style={{ color: "var(--text-muted)" }}>// EXPERIENCE</div>
              <div style={{ color: "#fff", fontWeight: "bold", marginTop: "4px", fontSize: "13px" }}>5+ Years</div>
            </div>
            <div>
              <div style={{ color: "var(--text-muted)" }}>// EDUCATION</div>
              <div className="text-glow-cyan" style={{ color: "var(--neon-cyan)", fontWeight: "bold", marginTop: "4px", fontSize: "13px" }}>B.E. Comp Sci</div>
            </div>
            <div>
              <div style={{ color: "var(--text-muted)" }}>// LOCATION</div>
              <div style={{ color: "#fff", fontWeight: "bold", marginTop: "4px", fontSize: "13px" }}>Bengaluru, IN</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex-wrap">
            <button
              onClick={() => {
                const el = document.getElementById("terminal-section");
                el?.scrollIntoView({ behavior: "smooth" });
                triggerTerminalCommand("about");
              }}
              className="cyber-btn"
            >
              <TerminalIcon style={{ width: "16px", height: "16px" }} />
              Initialize Terminal
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("contact-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="cyber-btn cyber-btn-green"
            >
              <Mail style={{ width: "16px", height: "16px" }} />
              Secure Ping
            </button>
          </div>
        </div>

        {/* Hero Right: 3D Hologram Cube */}
        <div 
          className="flex-center"
          style={{
            height: "400px",
            position: "relative",
          }}
        >
          <div 
            style={{
              position: "absolute",
              width: "250px",
              height: "250px",
              background: "radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%)",
              filter: "blur(30px)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          ></div>
          <div style={{ width: "100%", height: "100%", maxWidth: "400px" }}>
            <HologramCube />
          </div>
        </div>

      </section>

      {/* SECTION 2: INTERACTIVE TERMINAL */}
      <section id="terminal-section" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="section-header">
          <TerminalIcon style={{ width: "20px", height: "20px", color: "var(--neon-cyan)" }} />
          <h2 style={{ fontSize: "18px", color: "#fff" }}>
            [SYS_TERMINAL_INTERFACE]
          </h2>
        </div>
        <p className="section-desc">
          // Run commands directly or interact with buttons across the site to execute queries.
        </p>
        <DevTerminal />
      </section>

      {/* SECTION 3: SKILLS INVENTORY */}
      <section id="skills-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="section-header">
          <Code style={{ width: "20px", height: "20px", color: "var(--neon-green)" }} />
          <h2 style={{ fontSize: "18px", color: "#fff" }}>
            [SKILL_INVENTORY]
          </h2>
        </div>

        <div className="grid-2">
          
          <Card title="Core Languages" tag="PRIMARY" tagColor="cyan" subtitle="SYSTEM.SRC.LANG">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                Essential programming and scripting systems for logic and relational datasets.
              </p>
              <div className="flex-wrap">
                {["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL", "PHP"].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => triggerTerminalCommand(`skills`)}
                    className="cyber-btn"
                    style={{
                      fontSize: "11px",
                      padding: "6px 12px",
                      fontFamily: "var(--font-mono)",
                      clipPath: "none",
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Web Frameworks & CMS" tag="ENGINEER" tagColor="green" subtitle="WEB.STACK.FW">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                Frontend systems, UI frameworks, responsive libraries, and content architectures.
              </p>
              <div className="flex-wrap">
                {["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "WordPress"].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => triggerTerminalCommand(`skills`)}
                    className="cyber-btn cyber-btn-green"
                    style={{
                      fontSize: "11px",
                      padding: "6px 12px",
                      fontFamily: "var(--font-mono)",
                      clipPath: "none",
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Engineering Core" tag="SYSTEMS" tagColor="cyan" subtitle="ENG.CORE.INFRA">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                System architectures, network security protocols, system maintenance, and graphics design.
              </p>
              <div className="flex-wrap">
                {["Software Engineering", "Networking", "Risk Assessment", "System Supervision", "Graphic Design"].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => triggerTerminalCommand(`skills`)}
                    className="cyber-btn"
                    style={{
                      fontSize: "11px",
                      padding: "6px 12px",
                      fontFamily: "var(--font-mono)",
                      clipPath: "none",
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Global Communications" tag="META" tagColor="pink" subtitle="SYS.LANG.COMM">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                Languages of operating systems and global communication interfaces.
              </p>
              <div className="flex-wrap">
                {["English (Full Professional)", "Hindi (Bilingual)", "Nepali (Bilingual)"].map((lang) => (
                  <span
                    key={lang}
                    className="tag-label tag-pink"
                    style={{
                      fontSize: "11px",
                      padding: "6px 12px",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </Card>

        </div>
      </section>

      {/* SECTION 4: EXPERIENCE TIMELINE */}
      <section id="experience-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="section-header">
          <Briefcase style={{ width: "20px", height: "20px", color: "var(--neon-cyan)" }} />
          <h2 style={{ fontSize: "18px", color: "#fff" }}>
            [EXPERIENCE_LOG]
          </h2>
        </div>

        <div className="timeline">
          
          {/* Work item 1 */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="timeline-header">
                <h3 style={{ fontSize: "16px", color: "#fff", fontWeight: "bold" }}>
                  Web Developer @ Hapro Media Pvt Ltd
                </h3>
                <span className="tag-label tag-green">
                  JULY 2021 - PRESENT (5+ Years)
                </span>
              </div>
              <div className="timeline-meta">Kathmandu, Nepal (Co-founded Digital Agency)</div>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.6, maxWidth: "750px" }}>
                Co-founded and managed a digital agency segment. Engineered responsive WordPress platforms, integrated customizable React features, and built custom frontends. Designed marketing graphics and media content to drive customer metrics.
              </p>
              <div className="flex-wrap" style={{ marginTop: "4px" }}>
                {["React.js", "WordPress", "JavaScript", "Tailwind CSS", "Graphic Design"].map((tag) => (
                  <span key={tag} className="tag-label" style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Work item 2 */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="timeline-header">
                <h3 style={{ fontSize: "16px", color: "#fff", fontWeight: "bold" }}>
                  Senior Computer Engineer @ ELECTROMAC Solar Systems
                </h3>
                <span className="tag-label tag-cyan">
                  NOV 2018 - JUNE 2021 (2.8 Years)
                </span>
              </div>
              <div className="timeline-meta">Parwanoo, Himachal Pradesh, India</div>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.6, maxWidth: "750px" }}>
                Lead developer for company digital sections. Audited risk vectors, administered security compliance protocols, and supervised network infrastructures. Created promotional vector graphics and optimized software tools.
              </p>
              <div className="flex-wrap" style={{ marginTop: "4px" }}>
                {["Website Maintenance", "Networking", "Risk Assessment", "Illustrator", "System Audits"].map((tag) => (
                  <span key={tag} className="tag-label" style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Work item 3 */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="timeline-header">
                <h3 style={{ fontSize: "16px", color: "#fff", fontWeight: "bold" }}>
                  IT Professional @ IT NEPAL PRIVATE LIMITED
                </h3>
                <span className="tag-label tag-pink">
                  DEC 2013 - MAY 2014 (6 Months)
                </span>
              </div>
              <div className="timeline-meta">Kathmandu, Nepal</div>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.6, maxWidth: "750px" }}>
                Primary responsibilities focused on telecom database management, uploading metadata, and document verification for telecom nodes.
              </p>
              <div className="flex-wrap" style={{ marginTop: "4px" }}>
                {["Database Mgmt", "Data Verification", "Telecom Systems"].map((tag) => (
                  <span key={tag} className="tag-label" style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: EDUCATION & CERTIFICATIONS */}
      <section id="education-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="section-header">
          <GraduationCap style={{ width: "20px", height: "20px", color: "var(--neon-green)" }} />
          <h2 style={{ fontSize: "18px", color: "#fff" }}>
            [ACADEMIC_CREDENTIALS]
          </h2>
        </div>

        <div className="grid-3">
          
          <div className="cyber-panel p-5" style={{ background: "rgba(10, 10, 12, 0.6)" }}>
            <h4 style={{ color: "#fff", fontSize: "12px" }}>// UNIVERSITY DEGREE</h4>
            <div style={{ color: "var(--neon-green)", fontFamily: "var(--font-mono)", fontWeight: "bold", fontSize: "13px", marginTop: "12px" }}>Kurukshetra University</div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>B.E. Computer Science Engineering</div>
            <div style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginTop: "16px" }}>Class of 2014 - 2018</div>
          </div>

          <div className="cyber-panel p-5" style={{ background: "rgba(10, 10, 12, 0.6)", gridColumn: "span 2" }}>
            <h4 style={{ color: "#fff", fontSize: "12px" }}>// CERTIFICATION ARTIFACTS</h4>
            
            <div 
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                marginTop: "16px",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Award style={{ width: "16px", height: "16px", color: "var(--neon-cyan)", flexShrink: 0 }} />
                <div>
                  <div style={{ color: "var(--text-primary)", fontWeight: "bold" }}>React Zero To Hero (5 Days)</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "9px" }}>Technical Competency</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Award style={{ width: "16px", height: "16px", color: "var(--neon-cyan)", flexShrink: 0 }} />
                <div>
                  <div style={{ color: "var(--text-primary)", fontWeight: "bold" }}>Frontend Development</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "9px" }}>Modern Web stacks</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Award style={{ width: "16px", height: "16px", color: "var(--neon-cyan)", flexShrink: 0 }} />
                <div>
                  <div style={{ color: "var(--text-primary)", fontWeight: "bold" }}>JavaScript Zero To Hero</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "9px" }}>Algorithm Execution</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Award style={{ width: "16px", height: "16px", color: "var(--neon-cyan)", flexShrink: 0 }} />
                <div>
                  <div style={{ color: "var(--text-primary)", fontWeight: "bold" }}>Computer Applications</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "9px" }}>System Software License</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: SECURE CHANNEL CONTACT */}
      <section id="contact-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="section-header">
          <Mail style={{ width: "20px", height: "20px", color: "var(--neon-cyan)" }} />
          <h2 style={{ fontSize: "18px", color: "#fff" }}>
            [SECURE_CHANNEL]
          </h2>
        </div>

        <div className="contact-grid">
          
          {/* Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h3 style={{ color: "var(--neon-cyan)", fontSize: "12px", fontWeight: "bold" }}>// COMMUNICATION_HUBS</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "12px", lineHeight: 1.5, maxWidth: "320px" }}>
              Connect to Abhimanyu's node. Submitting the mail pipeline prompts automated execution logs inside the terminal dashboard above.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-primary)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <MapPin style={{ width: "16px", height: "16px", color: "var(--neon-green)" }} />
                <span>Whitefield, Bangalore, Karnataka, India</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Phone style={{ width: "16px", height: "16px", color: "var(--neon-green)" }} />
                <span>8929144639</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Mail style={{ width: "16px", height: "16px", color: "var(--neon-green)" }} />
                <a href="mailto:meabhi868@gmail.com" className="hover:text-white" style={{ textDecoration: "underline" }}>
                  meabhi868@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Linkedin style={{ width: "16px", height: "16px", color: "var(--neon-green)" }} />
                <a
                  href="https://www.linkedin.com/in/selfmadeabhimanyu/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                  style={{ textDecoration: "underline", display: "inline-flex", alignItems: "center", gap: "4px" }}
                >
                  linkedin.com/in/selfmadeabhimanyu <ExternalLink style={{ width: "12px", height: "12px" }} />
                </a>
              </div>
            </div>
          </div>

          {/* Secure Ping Form */}
          <div>
            <form onSubmit={handleFormSubmit} className="cyber-panel p-6" style={{ display: "flex", flexDirection: "column", gap: "16px", background: "rgba(10, 10, 12, 0.6)" }}>
              <h4 style={{ color: "#fff", fontSize: "11px", fontWeight: "bold" }}>// INITIALIZE_PING_REQUEST</h4>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">01. SENDER_NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">02. SENDER_EMAIL</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">03. PAYLOAD_MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-textarea"
                  placeholder="Type secure message payload here..."
                ></textarea>
              </div>

              <div className="flex-between">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-secondary)" }}>
                  {formSubmitted ? (
                    <span style={{ color: "var(--neon-green)", fontWeight: "bold" }}>★ PING DISPATCHED SUCCESS ★</span>
                  ) : (
                    <span>Ready for transmission</span>
                  )}
                </div>
                <button type="submit" className="cyber-btn cyber-btn-green" style={{ padding: "8px 20px" }}>
                  <Send style={{ width: "14px", height: "14px" }} />
                  Transmit
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer 
        className="flex-between" 
        style={{
          borderTop: "1px solid rgba(0, 229, 255, 0.15)",
          paddingTop: "32px",
          paddingBottom: "64px",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--text-muted)",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          © {new Date().getFullYear()} ABHIMANYU CHAUDHARY. ALL RIGHTS RESERVED.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span>PORT: 443</span>
          <span style={{ color: "rgba(0, 229, 255, 0.2)" }}>|</span>
          <span>SEC: SSL_ON</span>
          <span style={{ color: "rgba(0, 229, 255, 0.2)" }}>|</span>
          <button 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              triggerTerminalCommand("clear");
            }}
            className="hover:text-white"
            style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontFamily: "inherit" }}
          >
            SYS_RESET
          </button>
        </div>
      </footer>

    </div>
  );
}
