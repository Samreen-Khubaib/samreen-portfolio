import { Ambient, Counter, Magnetic, Nav, Reveal, SkillTabs, Tilt, WordCycle } from "@/components/fx";
import { education, experience, profile, projects, rotating, stack, stats } from "@/data/portfolio";

const links = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ticker = stack.flatMap((s) => s.items);

const Arrow = () => (
  <svg className="arr" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Head = ({ n, eyebrow, title, children }) => (
  <Reveal className="head">
    <p className="eyebrow"><span>{n}</span>{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className="sub">{children}</p>}
  </Reveal>
);

export default function Home() {
  const [first, last] = profile.name.split(" ");
  const contact = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
    ["LinkedIn", "samreen-khubaib", profile.linkedin],
    ["GitHub", "Samreen-Khubaib", profile.github],
  ];

  return (
    <>
      <Ambient />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <Nav links={links} name={profile.name} initials={profile.initials} />

      <main>
        {/* HERO */}
        <div className="hero-bg">
        <section id="top" className="hero wrap">
          <div className="hero-copy">
            <p className="status"><span className="live" />Available for new roles · {profile.location}</p>
            <h1 aria-label={profile.name}>
              <span className="line"><span style={{ "--i": 0 }}>{first}</span></span>
              <span className="line grad"><span style={{ "--i": 1 }}>{last}</span></span>
            </h1>
            <p className="role">{profile.title} <span>/</span> {profile.focus}</p>
            <p className="lead">{profile.intro}</p>
            <p className="build">Currently building <WordCycle words={rotating} /></p>
            <div className="cta">
              <Magnetic href="#projects" className="btn primary">View projects <Arrow /></Magnetic>
              <Magnetic href="#contact" className="btn ghost">Get in touch</Magnetic>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <Tilt className="glass g-now" max={8}>
              <small>Now</small>
              <b>Junior Software Engineer</b>
              <span>OptimaGeeks · since Nov 2026</span>
            </Tilt>
            <Tilt className="glass g-code" max={8}>
              <div className="dots"><i /><i /><i /></div>
              <pre>{`const samreen = {
  frontend: ["React", "Next.js", "Flutter"],
  backend: ["Node.js", "NestJS"],
  ai: ["LiveKit", "OpenRouter", "LLMs"],
  data: ["PostgreSQL", "MongoDB"],
};`}</pre>
            </Tilt>
            <Tilt className="glass g-voice" max={8}>
              <div className="wave">{Array.from({ length: 16 }).map((_, i) => <i key={i} style={{ "--i": i }} />)}</div>
              <span>Voice agent · listening</span>
            </Tilt>
            <div className="arch"><span className="ring r1" /><span className="ring r2" /><svg className="badge" viewBox="0 0 200 200"><defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs><text><textPath href="#circ">FULL STACK ENGINEER • AI &amp; LLM • MERN • </textPath></text></svg><b>{"</>"}</b></div>
          </div>
          <a href="#about" className="scroll" aria-label="Scroll down"><i /></a>
        </section>
        </div>

        <div className="marquee" aria-hidden="true">
          <div>{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        {/* ABOUT */}
        <section id="about" className="wrap about">
          <Head n="01" eyebrow="About" title={<>Product-minded engineer, <em>full stack</em> and AI-fluent.</>} />
          <div className="about-grid">
            <Reveal className="about-text"><p>{profile.summary}</p></Reveal>
            <div className="stats">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 80} className="stat">
                  <b><Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} /></b>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="wrap">
          <Head n="02" eyebrow="Experience" title={<>Where I’ve <em>shipped.</em></>} />
          <ol className="tl">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.id} delay={60}>
                <span className="tl-node" aria-hidden="true" />
                <Tilt className="card job" max={2}>
                  <div className="job-top">
                    <div><h3>{e.role}</h3><p className="org">{e.org}</p></div>
                    <span className={`when ${i === 0 ? "now" : ""}`}>{i === 0 && <i className="live" />}{e.period}</span>
                  </div>
                  {e.project && <p className="proj">{e.project}</p>}
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="chips">{e.stack.map((s) => <span key={s} className="chip">{s}</span>)}</p>
                </Tilt>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="wrap">
          <Head n="03" eyebrow="Projects" title={<>Selected <em>builds.</em></>} />
          <div className="projects">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <Tilt className="card proj-card" max={2} as="article">
                  <span className="idx">0{i + 1}</span>
                  <div className="proj-main">
                    <p className="kicker">{p.period} · {p.role}</p>
                    <h3>{p.name}</h3>
                    <p className="tag">{p.tagline}</p>
                    <p>{p.description}</p>
                  </div>
                  <div className="proj-side">
                    <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                    <p className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</p>
                    {p.link && <a className="visit" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel || "View on GitHub"} <Arrow /></a>}
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="wrap">
          <Head n="04" eyebrow="Skills" title={<>The <em>toolbox.</em></>} />
          <Reveal><SkillTabs groups={stack} /></Reveal>
        </section>

        {/* EDUCATION */}
        <section id="education" className="wrap">
          <Head n="05" eyebrow="Education" title={<>Where it <em>started.</em></>} />
          <Reveal>
            <Tilt className="card edu-card" max={2}>
              <div className="edu-main">
                <p className="kicker">{education.period}</p>
                <h3>{education.degree}</h3>
                <p className="edu-school">{education.school}</p>
                <p className="edu-note">Final-year project: <b>{education.fyp}</b>, built as team lead.</p>
              </div>
              <div className="cgpa" aria-label={`CGPA ${education.cgpa} out of 4.00`}>
                <svg viewBox="0 0 120 120" aria-hidden="true"><circle className="ring-bg" cx="60" cy="60" r="52" /><circle className="ring-fg" cx="60" cy="60" r="52" /></svg>
                <div><b><Counter value={education.cgpa} decimals={2} /></b><span>CGPA / 4.00</span></div>
              </div>
            </Tilt>
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="wrap contact">
          <Reveal className="contact-card">
            <p className="eyebrow"><span>06</span>Contact</p>
            <h2>Let’s build something <em>worth shipping.</em></h2>
            <p className="sub">Open to full stack and AI integration roles. Email is the quickest way to reach me.</p>
            <Magnetic href={`mailto:${profile.email}`} className="btn primary big">{profile.email} <Arrow /></Magnetic>
            <ul className="links">
              {contact.map(([l, v, h]) => (
                <li key={l}><a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}><small>{l}</small>{v}<Arrow /></a></li>
              ))}
            </ul>
          </Reveal>
        </section>
      </main>

      <footer className="foot wrap"><span>© 2026 {profile.name}</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
