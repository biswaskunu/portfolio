import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, STACK, LOG_ENTRIES, GALLERY_ITEMS, HERO_STATS } from "./data/data.js";

gsap.registerPlugin(ScrollTrigger);

const featured = ["sherlock", "chaindock", "iam-platform", "history-guesser"];
const projectVisuals = {
  sherlock: { label: "SYSTEM / OBSERVABILITY", code: ["$ sherlock --watch", "CPU      18.4%   ▂▃▂▁", "MEM      42.1%   ▄▅▄▃", "DISK IO  08.2MB/s ▂▁▃▂", "\u25b6 live stream connected"], tone: "visual-green" },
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
    <span className="visual-index">{String(featured.indexOf(project.id) + 1).padStart(2, "0")} / 04</span>
  </div>;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["Work", "#work"], ["About", "#about"], ["Open source", "#opensource"], ["Contact", "#contact"]];
  return <header className="editorial-header"><a className="wordmark" href="#top" aria-label="Biswash Rath home"><span className="wordmark-mark">BR</span><span>BISWASH RATH</span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span/><span/></button>
    <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-contact" href="mailto:kunubiswas2@gmail.com">Let's talk <Arrow diagonal /></a></nav>
  </header>;
}

function Hero() {
  return <section className="hero-editorial" id="top">
    <div className="hero-topline"><span>INDEPENDENT DEVELOPER · BHUBANESWAR, INDIA</span><span className="availability"><i/> OPEN TO REMOTE OPPORTUNITIES</span></div>
    <div className="hero-main">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">A HUMAN PERSPECTIVE ON TECHNOLOGY</p>
        <h1 className="hero-heading"><span>Building</span><span>the <em>unseen</em></span><span>systems<span className="period">.</span></span></h1>
        <p className="hero-intro">I'm <strong>Biswash Rath</strong> — a computer science undergrad and backend developer drawn to the systems behind the screen. I turn complex ideas into dependable software, mostly with Rust.</p>
        <div className="hero-links"><a className="text-link" href="#work">Explore selected work <Arrow /></a><a className="quiet-link" href="https://github.com/biswaskunu" target="_blank" rel="noreferrer">GITHUB ↗</a></div>
      </div>
      <figure className="portrait-frame"><img src="/biswash-rath-profile.webp" alt="Portrait of Biswash Rath" fetchPriority="high" width="960" height="1280"/><figcaption><span>01 / THE BUILDER</span><span>ODISHA, IN</span></figcaption><span className="portrait-stamp">BR<span>—</span></span></figure>
    </div>
    <div className="hero-bottom"><span>SCROLL TO EXPLORE <span className="scroll-line"/></span><p>Curiosity first. <em>Engineering always.</em></p></div>
  </section>;
}

function Marquee() {
  const tools = ["RUST", "AXUM", "POSTGRESQL", "TOKIO", "SQLx", "JAVA", "REACT", "DOCKER", "LINUX"];
  return <div className="marquee" aria-label="Technologies: Rust, Axum, PostgreSQL, Tokio, SQLx, Java, React, Docker and Linux"><div className="marquee-track">{[...tools, ...tools].map((t, i) => <span key={`${t}-${i}`}>{t}<b>✳</b></span>)}</div></div>;
}

function Work() {
  const projects = featured.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const other = PROJECTS.filter(p => !featured.includes(p.id));
  return <section className="section work-section" id="work"><div className="section-top"><Reveal><p className="eyebrow">01 — SELECTED WORK</p><h2 className="section-heading">Ideas made<br/><em>operational.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>A selection of systems, tools and experiments I've taken from a blank file to something that works.</p><span>2024 — 2026</span></Reveal></div>
    <div className="featured-grid">{projects.map((p, i) => <Reveal key={p.id} className={`featured-project project-${i}`} delay={i % 2 ? 0.1 : 0}><a className="project-hit" href={p.url} target="_blank" rel="noreferrer" aria-label={`View ${p.name} on GitHub`}><ProjectVisual project={p}/><div className="project-info"><div><span className="project-number">0{i + 1} / FEATURED PROJECT</span><h3>{p.name}</h3><p>{p.tagline}</p></div><span className="round-arrow"><Arrow diagonal/></span></div><p className="project-description">{p.description}</p><div className="project-tags">{p.tags.slice(0, 5).map(t => <span key={t}>{t}</span>)}</div></a></Reveal>)}</div>
    <div className="other-work"><div className="other-heading"><span>MORE FROM THE WORKBENCH</span><span>{String(other.length).padStart(2,"0")} PROJECTS</span></div>{other.map((p, i) => <a className="other-project" key={p.id} href={p.url} target="_blank" rel="noreferrer"><span className="other-number">0{i + 5}</span><span className="other-name">{p.name}<small>{p.tagline}</small></span><span className="other-stack">{p.tags.slice(0,3).join(" · ")}</span><Arrow diagonal/></a>)}</div>
  </section>;
}

function About() {
  return <section className="section about-section" id="about"><div className="section-top"><Reveal><p className="eyebrow">02 — A LITTLE CONTEXT</p><h2 className="section-heading">More than<br/><em>the code.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>Good engineering starts with curiosity — and gets better when you understand the people and problems around it.</p></Reveal></div>
    <div className="about-grid"><Reveal className="about-statement"><p>I'm currently pursuing a B.Tech in Computer Science at <strong>Silicon Institute of Technology</strong>, where I get to turn late-night questions into working prototypes.</p><p>My focus is backend engineering: APIs, authentication, data modelling, async systems and the details that make software reliable. I care about understanding how things work, not just which library makes them work.</p><p>Outside the editor, you'll probably find me solving a cube, reading about science, or chasing the next interesting problem.</p></Reveal><Reveal className="about-facts" delay={0.12}><div className="fact"><span>EDUCATION</span><strong>B.Tech · Computer Science</strong><small>Silicon Institute of Technology, Bhubaneswar</small></div><div className="fact"><span>ACADEMIC RECORD</span><strong>9.58 <small>/ 10</small></strong><small>Year-one CGPA</small></div><div className="fact"><span>BASED IN</span><strong>Bhubaneswar, India</strong><small>Working remotely, everywhere</small></div></Reveal></div>
    <div className="stats-row">{HERO_STATS.slice(0,3).map(s=><div className="stat-block" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
  </section>;
}

function OpenSource() {
  return <section className="section open-section" id="opensource"><div className="section-top"><Reveal><p className="eyebrow">03 — BEYOND MY REPOS</p><h2 className="section-heading">Learning in<br/><em>the open.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>Open source is where I learn from codebases bigger than my own — and contribute back when I can.</p></Reveal></div>
    <Reveal className="oss-feature"><div className="oss-mark">A<span>↗</span></div><div className="oss-copy"><span className="project-number">CONTRIBUTOR · RUST ECOSYSTEM</span><h3>Apache Iggy</h3><p>Working on SDK error-context preservation — helping errors carry the context developers need to understand what went wrong across the client and server boundary.</p><div className="oss-meta"><span>Rust</span><span>SDK · ERROR HANDLING</span><span>PR #4987</span></div></div><a className="round-arrow" href="https://github.com/apache/iggy/pull/4987" target="_blank" rel="noreferrer" aria-label="View Apache Iggy pull request"><Arrow diagonal/></a></Reveal>
    <div className="timeline"><div className="timeline-head"><span>THE TOOLKIT</span><span>TOOLS I REACH FOR</span></div><div className="tool-list">{STACK.map((s,i)=><Reveal className="tool-row" key={s.name} delay={i*.035}><span>0{i+1}</span><strong>{s.name}</strong><span>{s.role}</span><p>{s.detail}</p></Reveal>)}</div></div>
  </section>;
}

function Journey() {
  return <section className="section journey-section"><div className="section-top"><Reveal><p className="eyebrow">04 — THE JOURNEY SO FAR</p><h2 className="section-heading">Small steps.<br/><em>Real progress.</em></h2></Reveal><Reveal className="section-aside" delay={0.1}><p>Every project leaves me with a better question than the one I started with.</p></Reveal></div><div className="journey-list">{LOG_ENTRIES.filter(e=>e.title.includes("Smart India") || e.title.includes("Advancing") || e.title.includes("Odisha")).map((e,i)=><Reveal className="journey-item" key={e.title} delay={i*.06}><span>0{i+1}</span><div><small>{e.kind.toUpperCase()}</small><h3>{e.title}</h3><p>{e.detail}</p></div><span className="journey-year">2026</span></Reveal>)}</div><Reveal className="gallery-strip"><div className="gallery-caption"><span>FRAGMENTS OF THE JOURNEY</span><p>Some things are better seen than described.</p></div>{GALLERY_ITEMS.filter(x=>["sih-2026","advancing-rust","odisha-boards"].includes(x.id)).map(item=><figure key={item.id}><img src={item.imageWebp} alt={item.alt} loading="lazy"/><figcaption>{item.title}</figcaption></figure>)}</Reveal></section>;
}

function Contact() {
  return <section className="contact-editorial" id="contact"><Reveal><p className="eyebrow">05 — HAVE SOMETHING IN MIND?</p><h2>Let's make<br/><em>it matter.</em></h2><p className="contact-lede">Have a thoughtful project, an interesting engineering problem, or an opportunity to build something useful? I'd like to hear about it.</p><a className="contact-email" href="mailto:kunubiswas2@gmail.com">kunubiswas2@gmail.com <Arrow diagonal/></a></Reveal><div className="contact-bottom"><span>BHUBANESWAR, INDIA · OPEN TO REMOTE</span><div><a href="https://github.com/biswaskunu" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/biswash-rath-25a871379" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="mailto:kunubiswas2@gmail.com">EMAIL ↗</a></div></div></section>;
}

export default function Editorial() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(el, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out", delay: parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.fromTo(".hero-heading span", { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.12, ease: "power4.out", delay: 0.2 });
      gsap.fromTo(".portrait-frame img", { scale: 1.12 }, { scale: 1, duration: 1.5, ease: "power3.out", delay: 0.25 });
    });
    return () => ctx.revert();
  }, []);
  return <div className="editorial-site"><SiteHeader/><main><Hero/><Marquee/><Work/><About/><OpenSource/><Journey/><Contact/></main><footer className="editorial-footer"><a href="#top" className="footer-mark">BR.</a><span>© {new Date().getFullYear()} BISWASH RATH</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span></footer></div>;
}
