"use client";
import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades/slides children in once they enter the viewport. */
export function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv ${on ? "in" : ""} ${className}`} style={{ "--delay": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** Card with cursor spotlight + subtle 3D tilt. */
export function Tilt({ children, className = "", max = 5, accent, as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`} style={accent ? { "--accent": accent } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/** Link/button that leans toward the cursor. */
export function Magnetic({ children, className = "", href, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  return (
    <a ref={ref} href={href} className={className} onPointerMove={move} onPointerLeave={() => ref.current && (ref.current.style.transform = "")} {...rest}>
      {children}
    </a>
  );
}

/** Counts up to `value` when scrolled into view. */
export function Counter({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { const r = requestAnimationFrame(() => setN(value)); return () => cancelAnimationFrame(r); }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setN(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

/** Cycles through words with a slide animation. */
export function WordCycle({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="cycle" aria-live="off">
      {words.map((w, k) => (
        <b key={w} className={k === i ? "on" : k === (i + words.length - 1) % words.length ? "out" : ""}>{w}</b>
      ))}
      <i className="cycle-size" aria-hidden="true">{[...words].sort((a, b) => b.length - a.length)[0]}</i>
    </span>
  );
}

/** Top scroll progress bar + soft cursor glow, mounted once. */
export function Ambient() {
  const bar = useRef(null);
  const glow = useRef(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        bar.current && (bar.current.style.transform = `scaleX(${p})`);
      });
    };
    const onMove = (e) => glow.current && (glow.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduced() && window.matchMedia("(pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="glow" ref={glow} aria-hidden="true" />
    </>
  );
}

/** Floating pill nav with active-section highlighting and a mobile menu. */
export function Nav({ links, name, initials }) {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const ids = ["top", ...links.map((l) => l.id)];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    const s = () => setStuck(window.scrollY > 24);
    s();
    window.addEventListener("scroll", s, { passive: true });
    return () => (io.disconnect(), window.removeEventListener("scroll", s));
  }, [links]);
  return (
    <header className={`nav ${stuck ? "stuck" : ""} ${open ? "open" : ""}`}>
      <a href="#top" className="brand" aria-label={`${name} — top`}><b>{initials}</b><span>{name}</span></a>
      <nav aria-label="Primary">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "cur" : ""} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Let’s talk</a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}

/** Tabbed skill browser. */
export function SkillTabs({ groups }) {
  const [k, setK] = useState(0);
  return (
    <div className="skills">
      <div className="tabs" role="tablist" aria-label="Skill groups">
        {groups.map((g, i) => (
          <button key={g.label} role="tab" aria-selected={i === k} className={i === k ? "on" : ""} onClick={() => setK(i)}>
            {g.label}<small>{g.items.length}</small>
          </button>
        ))}
      </div>
      <div className="tabpanel" role="tabpanel" key={k}>
        {groups[k].items.map((s, i) => <span key={s} className="chip big" style={{ "--i": i }}>{s}</span>)}
      </div>
    </div>
  );
}
