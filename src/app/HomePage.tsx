import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  Briefcase,
  Code2,
} from "lucide-react";

import { personalInfo, skills, experiences, projects, education } from "@/data/portfolio";
import { Typewriter } from "@/components/Typewriter";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/home/Nav";
import { ProjectFilter } from "@/components/home/ProjectFilter";
import { ContactForm } from "@/components/home/ContactForm";
import { FloatingActions } from "@/components/home/FloatingActions";
import { LatestPosts } from "@/components/blog/LatestPosts";
import { Github, Linkedin, WhatsApp } from "@/components/icons";
import type { BlogPostMeta } from "@/lib/blog";

const HERO_TITLES = ["Frontend Engineer", "React · TypeScript · Next.js"];

const visibleProjects = projects.filter((project) => project.visible !== false);

/*
  The whole page is a server component. Only the interactive pieces are client
  islands: Nav (scroll + menu), Typewriter, ProjectFilter, ContactForm,
  FloatingActions, and the Reveal observer. Everything else, including every
  project card, is static HTML that never gets hydrated.
*/
function Section({
  id,
  children,
  className = "",
  style,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section id={id} style={style}>
      <Reveal className={className}>{children}</Reveal>
    </section>
  );
}

interface HomePageProps {
  latestPosts: BlogPostMeta[];
}

export default function HomePage({ latestPosts }: HomePageProps) {
  return (
    <>
      <Nav />

      <main>
        {/* HERO */}
        <section id="hero" className="hero">
          <div className="hero-bg">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-grid" />
          </div>

          <div className="container hero-grid-layout">
            {/* Left */}
            <div className="hero-content">
              <a href="#contact" className="hero-badge">
                <span className="hero-badge-dot" />
                {personalInfo.availability}
              </a>

              <h1 className="hero-name">
                <span className="gradient-text">{personalInfo.name.split(" ")[0]}</span>
                <br />
                <span style={{ color: "var(--text-primary)" }}>{personalInfo.name.split(" ")[1]}</span>
              </h1>

              <p className="hero-title" aria-label="Frontend Engineer, React, TypeScript, Next.js">
                <Typewriter words={HERO_TITLES} />
              </p>

              <p className="hero-description">{personalInfo.bio}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View My Work <ChevronRight size={16} />
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Get In Touch
                </a>
              </div>

              <div className="hero-socials">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub Profile" aria-label="GitHub Profile">
                  <Github size={18} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn Profile" aria-label="LinkedIn Profile">
                  <Linkedin size={18} />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="social-link" title="Send Email" aria-label="Send Email">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Right - Avatar */}
            <div className="hero-avatar-section">
              <div className="hero-avatar-ring">
                <div className="hero-avatar-img">
                  <Image src="/sodiq-muhammed.jpeg" alt="Sodiq Muhammed" width={380} height={380} priority />
                </div>

                {/* Float cards */}
                <div className="hero-float-card hero-float-card-1">
                  <div className="float-card-icon"><Briefcase size={20} /></div>
                  <div className="float-card-value">Frontend</div>
                  <div className="float-card-label">React · TypeScript · Next.js</div>
                </div>

                <div className="hero-float-card hero-float-card-2">
                  <div className="float-card-icon"><Code2 size={20} /></div>
                  <div className="float-card-value">Production</div>
                  <div className="float-card-label">Dashboards &amp; business apps</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about">
          <div className="about-grid">
            {/* Left */}
            <div>
              <p className="section-label">About Me</p>
              <h2 className="section-title">
                I build production web apps with{" "}
                <span className="gradient-text">React, TypeScript and Next.js</span>
              </h2>
              <p className="section-subtitle" style={{ marginBottom: "24px" }}>
                I&apos;m a frontend engineer with a Computer Science degree from the University of Lagos. I build production web applications — from complex dashboards and business workflows to responsive product interfaces.
              </p>
              <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "32px" }}>
                My work spans fintech administration and reporting, marketing automation, and an e-learning platform built for users on low-bandwidth connections. Alongside the interfaces themselves I work on API integration, state management, access control, testing and CI/CD — the engineering around the frontend.
              </p>

              {/* Education card */}
              <div className="card" style={{ padding: "24px", background: "var(--bg-card)" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ fontSize: "32px" }}>🎓</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "4px" }}>{education.degree}</div>
                    <div style={{ color: "var(--text-secondary)", fontSize: "14px" }}>{education.institution}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Skills */}
            <div>
              <p className="section-label">Technical Stack</p>
              <div className="skills-grid" style={{ marginTop: "8px" }}>
                {skills.map((cat) => (
                  <div key={cat.category} className="card skill-category">
                    <div className="skill-category-name">{cat.category}</div>
                    <div className="skill-items">
                      {cat.items.map((item) => (
                        <span key={item} className="skill-item">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" style={{ background: "var(--bg-secondary)" }}>
          <p className="section-label">Experience</p>
          <h2 className="section-title" style={{ marginBottom: "8px" }}>
            Where I&apos;ve built <span className="gradient-text">real things</span>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "56px" }}>
            Production systems in fintech, marketing, education and logistics — client work, not tutorials.
          </p>

          <div className="experience-list">
            {experiences.map((exp, i) => (
              <div key={i} className="card experience-card">
                <div className="exp-header">
                  <div>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-role">{exp.role}</div>
                  </div>
                  <div className="exp-meta">
                    <div className="exp-period">{exp.period}</div>
                    <div className="exp-type">{exp.type}</div>
                  </div>
                </div>
                <p className="exp-description">{exp.description}</p>
                <ul className="exp-highlights">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects">
          <p className="section-label">Selected Work</p>
          <h2 className="section-title" style={{ marginBottom: "8px" }}>
            Professional work first, <span className="gradient-text">personal experiments second</span>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "40px" }}>
            Case studies and client platforms first — these are based on real production systems and real users.
          </p>

          <ProjectFilter />

          <div className="projects-grid">
            {visibleProjects.map((project, i) => (
              <div
                key={project.id}
                className="card project-card"
                data-project-card
                data-category={project.category.toLowerCase()}
                data-featured={project.featured ? "true" : "false"}
              >
                {/* Image area */}
                <div className="project-image">
                  <span className="project-number">0{i + 1}</span>
                  {project.featured && (
                    <span className="project-featured-badge">Featured</span>
                  )}
                  <span className="project-image-placeholder">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      project.title.slice(0, 2).toUpperCase()
                    )}
                  </span>
                  <div className="project-image-overlay">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        style={{ fontSize: "13px", padding: "9px 18px" }}
                      >
                        <ExternalLink size={14} /> Read Case Study
                      </a>
                    )}
                    {project.private ? (
                      <span
                        className="btn btn-ghost"
                        style={{ fontSize: "13px", padding: "9px 18px", background: "rgba(0,0,0,0.5)", opacity: 0.6, cursor: "default" }}
                        title="Private client project — source not publicly available"
                      >
                        🔒 Private
                      </span>
                    ) : project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ fontSize: "13px", padding: "9px 18px", background: "rgba(0,0,0,0.5)" }}
                        aria-label={`View source code for ${project.title}`}
                      >
                        <Github size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="project-content">
                  <div className="project-category">{project.category}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-metrics">
                    {project.metrics.map((m) => (
                      <span key={m} className="project-metric">{m}</span>
                    ))}
                  </div>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.private ? (
                      <span
                        className="btn btn-ghost"
                        style={{ fontSize: "13px", padding: "8px 14px", flex: 1, justifyContent: "center", opacity: 0.5, cursor: "default" }}
                        title="Private client project — source not publicly available"
                      >
                        🔒 Private Repo
                      </span>
                    ) : project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ fontSize: "13px", padding: "8px 14px", flex: 1, justifyContent: "center" }}
                        aria-label={`${project.title} source code on GitHub`}
                      >
                        <Github size={14} /> Source
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{ fontSize: "13px", padding: "8px 14px", flex: 1, justifyContent: "center" }}
                      >
                        <ArrowUpRight size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub CTA */}
          <div style={{ textAlign: "center", marginTop: "56px" }}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: "14px" }}>
              <Github size={16} /> View all repositories on GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </Section>

        {/* LATEST POSTS */}
        <LatestPosts posts={latestPosts} />

        {/* CONTACT */}
        <Section id="contact" style={{ background: "var(--bg-secondary)" } as React.CSSProperties}>
          <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", marginBottom: "64px" }}>
            <p className="section-label" style={{ justifyContent: "center" }}>Contact</p>
            <h2 className="section-title">
              Let&apos;s build something <span className="gradient-text">remarkable</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Open to full-time roles, contract work, and interesting technical conversations. Based in Lagos, Nigeria — open to relocation to Canada, UK, or EU.
            </p>
          </div>

          <div className="contact-grid">
            {/* Form */}
            <div>
              <ContactForm />

              {/* Direct contact buttons */}
              <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "center", marginBottom: "4px" }}>
                  Or reach out directly
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a
                    href={`https://wa.me/${personalInfo.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                    style={{ flex: 1, justifyContent: "center", padding: "12px", fontSize: "13px" }}
                  >
                    <WhatsApp size={16} />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="btn btn-ghost"
                    style={{ flex: 1, justifyContent: "center", padding: "12px", fontSize: "13px" }}
                  >
                    <Mail size={16} />
                    Send Email
                  </a>
                </div>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="btn btn-ghost"
                  style={{ justifyContent: "center", padding: "12px", fontSize: "13px" }}
                >
                  <Phone size={16} />
                  Call {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Info */}
            <div className="contact-info">
              <div className="card contact-info-item">
                <div className="contact-info-icon"><Mail size={20} /></div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <a href={`mailto:${personalInfo.email}`} className="contact-info-value" style={{ textDecoration: "none", color: "var(--text-primary)" }}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="card contact-info-item">
                <div className="contact-info-icon"><Phone size={20} /></div>
                <div>
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-value">{personalInfo.phone}</div>
                </div>
              </div>

              <div className="card contact-info-item">
                <div className="contact-info-icon"><MapPin size={20} /></div>
                <div>
                  <div className="contact-info-label">Location</div>
                  <div className="contact-info-value">{personalInfo.location} · Open to relocation</div>
                </div>
              </div>

              <div className="card contact-info-item">
                <div className="contact-info-icon"><Github size={20} /></div>
                <div>
                  <div className="contact-info-label">GitHub</div>
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-info-value" style={{ textDecoration: "none", color: "var(--accent-cyan)" }}>
                    github.com/msodiq19 ↗
                  </a>
                </div>
              </div>

              {/* Availability block */}
              <div style={{ padding: "24px", background: "var(--grad-subtle)", border: "1px solid var(--border-active)", borderRadius: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <span style={{ width: 8, height: 8, background: "#10b981", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
                  <span style={{ fontWeight: 600, color: "#34d399", fontSize: "14px" }}>Open to Opportunities</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  Actively seeking full-time roles or contract work in Canada, UK, or EU. Visa sponsorship required. Available for remote work globally.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <span className="nav-logo" style={{ fontSize: "18px", cursor: "default" }}>MS.</span>
            <p className="footer-copy" style={{ marginTop: "6px" }}>
              © 2026 Sodiq Muhammed. Built with Next.js.
            </p>
          </div>
          <div className="footer-links">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Send an email">Email</a>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </>
  );
}
