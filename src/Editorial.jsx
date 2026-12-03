import { useEffect, useState } from "react";
import { PROJECTS, LOG_ENTRIES, GALLERY_ITEMS } from "./data/data.js";

const featured = ["sherlock", "lala", "history-guesser", "chaindock", "iam-platform"];
const projectVisuals = {
  sherlock: { label: "SYSTEM / OBSERVABILITY", code: ["$ sherlock --watch", "CPU      18.4%   ▂▃▂▁", "MEM      42.1%   ▄▅▄▃", "DISK IO  08.2MB/s ▂▁▃▂", "\u25b6 live stream connected"], tone: "visual-green" },
  lala: { label: "SYSTEMS / TEXT EDITOR", code: ["LALA  —  TEXT EDITOR", "-------------------", "1  int main(void) {", "2    // edit in C", "3    return 0;", "4  }"], tone: "visual-orange" },
  chaindock: { label: "SECURITY / DOCUMENT INTEGRITY", image: "/gallery/chainDock.webp", tone: "visual-orange" },
  "iam-platform": { label: "IDENTITY / ACCESS CONTROL", code: ["POST /v1/auth/refresh", "200 OK   ·  14ms", "{", '  "access_token": "••••••••",', '  "rotation": "verified",', '  "session": "active"', "}"], tone: "visual-blue" },
  "history-guesser": { label: "FULL-STACK / GEO GAME", image: "/gallery/history-guesser.webp", tone: "visual-purple" },
};

function Reveal({ children, className = "", delay = 0 }) {
  return <div className={`reveal-up ${className}`} style={{ "--reveal-delay": `${delay}s` }}>{children}</div>;
}

function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ProjectVisual({ project }) {
  const visual = projectVisuals[project.id];
  if (!visual) return <div className="project-visual visual-neutral"><span className="visual-label">{project.name.toUpperCase()}</span><div className="visual-orbit"><span>BR</span></div></div>;
  return <div className={`project-visual ${visual.tone}`}>
    <span className="visual-label">{visual.label}</span>
    {visual.image ? <img src={visual.image} alt={`${project.name} project preview`} loading="lazy" /> : <pre>{visual.code.join("\n")}</pre>}
    <span className="visual-index">{String(featured.indexOf(project.id) + 1).padStart(2, "0")} / 05</span>
  </div>;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["About", "#about"], ["Work", "#work"], ["Journey", "#journey"], ["Contact", "#contact"]];
  return <header className="editorial-header"><a className="wordmark" href="#top" aria-label="Biswash Rath home">Biswash Rath</a>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span/><span/></button>
    <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-contact" href="mailto:kunubiswas2@gmail.com">Let's talk <Arrow diagonal /></a></nav>
  </header>;
}

function Hero() {
  return <section className="hero-editorial hero-centered" id="top">
    <div className="hero-topline"><span><i/> SOFTWARE ENGINEER · BACKEND DEVELOPER</span><span className="availability">BASED IN BHUBANESWAR, INDIA</span></div>
    <div className="hero-centered-content">
      <p className="hero-centered-kicker">BUILDING SYSTEMS · LEARNING IN PUBLIC</p>
      <h1 className="hero-name-centered">Biswash Rath<span>.</span></h1>
      <p className="hero-centered-sub">Backend-focused software engineer, curious about systems, data and the details behind reliable software.</p>
      <a className="hero-scroll-link" href="#about">SCROLL TO KNOW ME <span>↓</span></a>
    </div>
    <div className="hero-bottom"><span>SOFTWARE · SYSTEMS · BACKEND</span><p>BUILDING &amp; LEARNING THROUGH CODE</p><span>AN ONGOING EXPLORATION</span></div>
  </section>;
}

function Marquee() {
  const tools = ["RUST", "AXUM", "POSTGRESQL", "TOKIO", "SQLx", "JAVA", "REACT", "DOCKER", "LINUX"];
  return <div className="marquee" aria-label="Technologies: Rust, Axum, PostgreSQL, Tokio, SQLx, Java, React, Docker and Linux"><div className="marquee-track">{[...tools, ...tools].map((t, i) => <span key={`${t}-${i}`}>{t}<b>✳</b></span>)}</div></div>;
}

function Work() {
  const projects = featured.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const other = PROJECTS.filter(p => !featured.includes(p.id));
  return <section className="section work-section" id="work"><div className="section-top"><Reveal><p className="eyebrow">02 — SELECTED WORK</p><h2 className="section-heading">Ideas made<br/><em>operational.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>A selection of systems, tools and experiments I've taken from a blank file to something that works.</p><span>2024 — 2026</span></Reveal></div>
    <div className="featured-grid">{projects.map((p, i) => <Reveal key={p.id} className={`featured-project project-${i}`} delay={i % 2 ? 0.1 : 0}><a className="project-hit" href={p.url} target="_blank" rel="noreferrer" aria-label={`View ${p.name} on GitHub`}><ProjectVisual project={p}/><div className="project-info"><div><span className="project-number">0{i + 1} / FEATURED PROJECT</span><h3>{p.name}</h3><p>{p.tagline}</p></div><span className="round-arrow"><Arrow diagonal/></span></div><p className="project-description">{p.description}</p><div className="project-tags">{p.tags.slice(0, 5).map(t => <span key={t}>{t}</span>)}</div></a></Reveal>)}</div>
    <div className="other-work"><div className="other-heading"><span>MORE FROM THE WORKBENCH</span><span>{String(other.length).padStart(2,"0")} PROJECTS</span></div>{other.map((p, i) => <a className="other-project" key={p.id} href={p.url} target="_blank" rel="noreferrer"><span className="other-number">{String(i + 6).padStart(2,"0")}</span><span className="other-name">{p.name}<small>{p.tagline}</small></span><span className="other-stack">{p.tags.slice(0,3).join(" · ")}</span><Arrow diagonal/></a>)}</div>
  </section>;
}

function About() {
  return <section className="section about-section about-intro-section" id="about">
    <div className="about-profile-grid">
      <Reveal className="about-profile-copy">
        <p className="eyebrow">01 — THE PERSON BEHIND THE CODE</p>
        <h2 className="about-profile-name">Biswash<br/><em>Rath.</em></h2>
        <p className="about-profile-lede">Computer Science undergraduate · Backend developer · Builder</p>
        <div className="about-profile-facts">
          <div className="profile-fact"><span>QUALIFICATION</span><strong>B.Tech, Computer Science &amp; Engineering</strong><small>Silicon Institute of Technology · Bhubaneswar</small></div>
          <div className="profile-fact"><span>ACADEMIC PERFORMANCE</span><strong>9.58 <small>/ 10 CGPA</small></strong><small>First-year aggregate</small></div>
          <div className="profile-fact"><span>CURRENT FOCUS</span><strong>Backend &amp; systems engineering</strong><small>APIs · Authentication · Data modelling · Async systems</small></div>
        </div>
        <div className="profile-skills"><span className="profile-skills-label">TECH I WORK WITH</span><div>{["Rust", "Axum", "PostgreSQL", "Tokio", "SQLx", "Java", "React", "Docker", "Linux"].map(skill=><span key={skill}>{skill}</span>)}</div></div>
      </Reveal>
      <Reveal className="about-profile-visual" delay={0.12}>
        <figure className="about-original-portrait"><img src="/biswash-rath-profile.webp" alt="Portrait of Biswash Rath" width="960" height="1280" loading="lazy" decoding="async"/><figcaption><span>BHUBANESWAR, INDIA</span><span>01 / PROFILE</span></figcaption></figure>
      </Reveal>
    </div>
  </section>;
}

function Journey() {
  return <section className="section journey-section" id="journey"><div className="section-top"><Reveal><p className="eyebrow">03 — THE JOURNEY SO FAR</p><h2 className="section-heading">Small steps.<br/><em>Real progress.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>Every project leaves me with a better question than the one I started with.</p></Reveal></div><div className="journey-list">{LOG_ENTRIES.filter(e=>e.title.includes("Smart India") || e.title.includes("Advancing") || e.title.includes("Odisha")).map((e,i)=><Reveal className="journey-item" key={e.title} delay={i*.06}><span>0{i+1}</span><div><small>{e.kind.toUpperCase()}</small><h3>{e.title}</h3><p>{e.detail}</p></div><span className="journey-year">2026</span></Reveal>)}</div><Reveal className="gallery-strip"><div className="gallery-caption"><span>FRAGMENTS OF THE JOURNEY</span><p>Some things are better seen than described.</p></div>{GALLERY_ITEMS.filter(x=>["sih-2026","advancing-rust","odisha-boards"].includes(x.id)).map(item=><figure key={item.id}><img src={item.imageWebp} alt={item.alt} loading="lazy"/><figcaption>{item.title}</figcaption></figure>)}</Reveal></section>;
}

function Contact() {
  return <section className="contact-editorial" id="contact"><Reveal><p className="eyebrow">04 — HAVE SOMETHING IN MIND?</p><h2>Let's make<br/><em>it matter.</em></h2><p className="contact-lede">Have a thoughtful project, an interesting engineering problem, or an opportunity to build something useful? I'd like to hear about it.</p><a className="contact-email" href="mailto:kunubiswas2@gmail.com">kunubiswas2@gmail.com <Arrow diagonal/></a></Reveal><div className="contact-bottom"><span>BHUBANESWAR, INDIA · OPEN TO REMOTE</span><div><a href="https://github.com/biswaskunu" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/biswash-rath-25a871379" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="mailto:kunubiswas2@gmail.com">EMAIL ↗</a></div></div></section>;
}

export default function Editorial() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Keep GSAP and ScrollTrigger out of the initial route's critical bundle.
    // They are only needed for decorative motion after the page has hydrated.
    let cancelled = false;
    let context;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          gsap.utils.toArray(".reveal-up").forEach((el) => {
            const delay = Number.parseFloat(
              getComputedStyle(el).getPropertyValue("--reveal-delay")
            ) || 0;
            gsap.fromTo(
              el,
              { y: 34, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.85,
                ease: "power3.out",
                delay,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }
            );
          });
          gsap.fromTo(
            ".hero-name-centered",
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: "power4.out", delay: 0.12 }
          );
          gsap.fromTo(
            ".about-original-portrait img",
            { scale: 1.04 },
            { scale: 1, duration: 1.2, ease: "power3.out", delay: 0.18 }
          );
        });
      }
    ).catch((error) => {
      // Motion is progressive enhancement; the page remains fully usable.
      console.warn("Decorative motion could not be initialised:", error);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);
  return <div className="editorial-site"><SiteHeader/><main><Hero/><About/><Marquee/><Work/><Journey/><Contact/></main><footer className="editorial-footer"><a href="#top" className="footer-mark">BR.</a><span>© {new Date().getFullYear()} BISWASH RATH</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span></footer></div>;
}
