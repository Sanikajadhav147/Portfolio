"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Sun, Moon, Mail, ExternalLink, Code2, Layout, Download, Send, User, Briefcase, Globe, Monitor, Layers } from "lucide-react";

function GithubIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

function Section({ id, children, className = "" }) {
  return <section id={id} className={`py-28 px-6 max-w-6xl mx-auto ${className}`}>{children}</section>;
}

function Title({ tag, text }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-20">
      <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-pink-500/10 text-accent text-sm font-bold tracking-widest uppercase mb-5 border border-accent/20">{tag}</span>
      <h2 className="text-4xl md:text-6xl font-black">{text}</h2>
    </motion.div>
  );
}

function Skill({ name, level, delay }) {
  const ref = useRef(null);
  const vis = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex justify-between text-sm font-bold mb-2"><span className="text-foreground">{name}</span><span className="text-foreground/80">{level}%</span></div>
      <div className="h-2 rounded-full bg-muted overflow-hidden relative">
        <motion.div initial={{ width: 0 }} animate={vis ? { width: `${level}%` } : {}} transition={{ duration: 1.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [ok, setOk] = useState(false);
  const [active, setActive] = useState("home");
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState({ loading: false, success: false, error: null });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ loading: false, success: false, error: "Please fill all fields" });
      return;
    }
    
    setFormStatus({ loading: true, success: false, error: null });
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) throw new Error("Failed to send message");
      
      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", email: "", message: "" });
      
      setTimeout(() => setFormStatus(prev => ({ ...prev, success: false })), 5000);
    } catch (err) {
      setFormStatus({ loading: false, success: false, error: err.message });
    }
  };

  useEffect(() => {
    setOk(true);
    document.documentElement.classList.add("dark");
    const fn = () => {
      for (const id of ["home", "about", "experience", "skills", "projects", "education", "contact"]) {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top >= -200 && r.top <= 400) { setActive(id); break; } }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const toggle = () => { document.documentElement.classList.toggle("dark"); setDark(!dark); };
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenu(false); };
  const links = ["Home", "About", "Experience", "Skills", "Projects", "Education", "Contact"];

  const skillCategories = [
    {
      title: "Frontend",
      icon: "monitor",
      skills: [
        { n: "React / Next.js", l: 85 },
        { n: "JavaScript", l: 80 },
        { n: "Tailwind CSS", l: 85 },
        { n: "HTML5 / CSS3", l: 90 },
        { n: "WordPress", l: 78 },
      ]
    },
    {
      title: "Backend & Database",
      icon: "layers",
      skills: [
        { n: "Java", l: 70 },
        { n: "Python", l: 65 },
        { n: "MySQL", l: 68 },
      ]
    },
    {
      title: "DevOps & Tools",
      icon: "code",
      skills: [
        { n: "Git & GitHub", l: 85 },
        { n: "MATLAB", l: 55 },
      ]
    }
  ];

  const projects = [
    { t: "SevaSakhi Web Portal For Asha Workers", d: "Developed a web-based portal to digitize the citizen survey process for SevaSakhi workers. The system enables field workers to collect citizen information online, eliminating manual paperwork.", tech: ["Next.js", "Tailwind CSS", "MySQL", "Visual Studio Code"], g: "from-indigo-600 via-blue-500 to-cyan-400", link: null, github: null, cat: "Fullstack", icon: "layers" },
    { t: "KBPIMSR Website", d: "Created and maintained the institute website, fixing bugs and enhancing functionality for a seamless user experience.", tech: ["React.js", "Tailwind CSS"], g: "from-amber-600 via-orange-500 to-red-400", link: "https://kbpimsr.ac.in/", github: null, cat: "Frontend", icon: "globe" },
  ];

  const filters = ["", "", "", ""];
  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.cat === filter);

  const experience = [
    {
      role: "Frontend Developer",
      company: "Office of Information Technology, YCIS Satara",
      period: "Oct 2025 – Present",
      points: [
        "Developed and maintained university website using React. Optimized responsiveness, fixed bugs, and enhanced functionality using Tailwind CSS",
        "Coordinated workflows for content updates and team collaboration",
      ],
      liveWork: [
        { name: "rayatshikshan.edu", url: "https://rayatshikshan.edu/" },
        { name: "kbpimsr.ac.in", url: "https://kbpimsr.ac.in/" },
        { name: "unikbp.ac.in", url: "https://unikbp.ac.in/" },
        { name: "csc.ac.in", url: "https://csc.ac.in/" },
      ],
      tech: ["React.js", "JavaScript", "Tailwind CSS", "MySQL"],
    },
  ];

  const edu = [
    { deg: "B.Voc Software Development – III", sch: "Yashwantrao Chavan Institute of Science, Satara", yr: "Appearing", d: "Currently pursuing final year with focus on web development & software engineering." },
    { deg: "B.Voc Software Development – II", sch: "Yashwantrao Chavan Institute of Science, Satara", yr: "2024", d: "Scored 9.73 CGPA. Specialization in frontend development & databases." },
    { deg: "B.Voc Software Development – I", sch: "Yashwantrao Chavan Institute of Science, Satara", yr: "2023", d: "Scored 9.50 CGPA. Foundation in programming, data structures & algorithms." },
  ];

  if (!ok) return null;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Floating blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="blob-1 -top-[300px] -left-[200px]" />
        <div className="blob-2 -bottom-[200px] -right-[200px]" />
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="particle" style={{ left: `${6 + i * 6.5}%`, animationDuration: `${8 + i * 2}s`, animationDelay: `${i * 0.7}s` }} />
        ))}
      </div>

      {/* Navbar */}
      <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, type: "spring" }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="glass px-5 py-3 rounded-2xl flex justify-between items-center w-full max-w-4xl shadow-xl shadow-black/5">
          <span className="text-lg font-black cursor-pointer shimmer-text" onClick={() => go("home")}>&lt;Portfolio /&gt;</span>
          <nav className="hidden md:flex items-center gap-1">
            {links.map(n => (
              <button key={n} onClick={() => go(n.toLowerCase())}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${active === n.toLowerCase()
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105" : "text-muted-fg hover:text-foreground hover:bg-muted"}`}>
                {n}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="p-2.5 rounded-xl bg-muted hover:bg-card-hover transition-all hover:scale-110" aria-label="Theme">
              <motion.div key={String(dark)} initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring" }}>
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.div>
            </button>
            <button onClick={() => setMenu(!menu)} className="md:hidden p-2.5 rounded-xl bg-muted hover:bg-card-hover transition-colors">
              <div className="w-4 h-3 flex flex-col justify-between">
                <span className={`block h-0.5 bg-foreground rounded transition-all ${menu ? "rotate-45 translate-y-[5px]" : ""}`} />
                <span className={`block h-0.5 bg-foreground rounded transition-all ${menu ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-foreground rounded transition-all ${menu ? "-rotate-45 -translate-y-[5px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
        {menu && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-full mt-2 left-4 right-4 glass rounded-2xl p-3 md:hidden">
            {links.map(n => <button key={n} onClick={() => go(n.toLowerCase())} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-muted-fg hover:text-foreground hover:bg-muted transition-colors">{n}</button>)}
          </motion.div>
        )}
      </motion.header>

      <main className="relative z-10">
        {/* ═══ HERO ═══ */}
        <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-28 pb-16 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: "spring", bounce: 0.4 }} className="mb-10 relative">
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-card border-2 border-border flex items-center justify-center overflow-hidden relative z-10">
              <User className="w-20 h-20 text-muted-fg" />
            </div>
            <div className="profile-ring" />
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-3 -right-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-2xl shadow-xl shadow-indigo-500/40 z-20">
              <Code2 className="w-6 h-6" />
            </motion.div>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-4">Hello World, I'm</motion.p>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, type: "spring" }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-4 leading-none">
            Sanika{" "}<span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Jadhav</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="text-2xl md:text-3xl text-muted-fg font-light mb-14 h-10">
            <TypeAnimation sequence={["Frontend Developer 💻", 2000, "WordPress Developer 🌐", 2000, "Next.js Developer ⚡", 2000, "React.js Developer 🚀", 2000]} wrapper="span" speed={45} repeat={Infinity} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, type: "spring" }} className="flex flex-wrap justify-center gap-5">
            <button onClick={() => go("projects")}
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold text-lg shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 transition-all flex items-center gap-3">
              View Projects <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </button>
            <a href="/pdf/RESUME(sanika).pdf" download="Sanika_Jadhav_Resume.pdf" className="group px-8 py-4 rounded-2xl bg-card text-foreground font-bold text-lg border-2 border-border hover:border-accent hover:shadow-xl hover:shadow-accent-glow hover:scale-105 transition-all flex items-center gap-3">
              <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" /> Download CV
            </a>
          </motion.div>

          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mt-24 cursor-pointer opacity-40 hover:opacity-100 transition-opacity" onClick={() => go("about")}>
            <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 5v20M6 16l9 9 9-9" /></svg>
          </motion.div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <Section id="about">
          <Title tag="Introduction" text="About Me" />
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex-1 space-y-5 text-lg text-muted-fg leading-relaxed">
              <p>WordPress & Frontend Developer with hands-on experience in building responsive, user-friendly websites. Skilled in Next.js, Tailwind CSS, and WordPress CMS workflows.</p>
              <p>Strong problem-solver, quick learner, and team player. Currently interning at YCIS Satara (OIT Department) where I develop and maintain university websites using React.js, optimizing responsiveness and enhancing functionality.</p>
              <p>Seeking high-impact opportunities to apply my skills in frontend development and deliver exceptional digital experiences.</p>
            </motion.div>
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex-1 grid grid-cols-2 gap-5 w-full">
              {[{ v: "6+", l: "Projects Built", i: "🚀" }, { v: "12+", l: "Technologies", i: "⚡" }, { v: "4+", l: "Live Websites", i: "🌐" }, { v: "9.73", l: "CGPA", i: "🎓" }].map((s, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -8, scale: 1.02 }}
                  className="gradient-border cursor-default">
                  <div className="bg-card p-7 rounded-[1.15rem] relative z-10 text-center h-full">
                    <span className="text-3xl mb-2 block">{s.i}</span>
                    <h4 className="text-3xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">{s.v}</h4>
                    <p className="text-muted-fg text-sm font-semibold mt-1">{s.l}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Section>

        <div className="section-divider max-w-6xl mx-auto" />

        {/* ═══ WORK EXPERIENCE ═══ */}
        <Section id="experience">
          <Title tag="Resume" text="Work Experience" />
          <div className="max-w-4xl mx-auto">
            {experience.map((exp, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="relative pl-10 md:pl-14">
                {/* Timeline line */}
                <div className="absolute left-3 md:left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 opacity-40" />
                {/* Timeline dot */}
                <div className="absolute left-[5px] md:left-[13px] top-2">
                  <div className="w-5 h-5 rounded-full border-[3px] border-cyan-400 bg-background shadow-[0_0_12px_rgba(34,211,238,0.4)]" />
                </div>

                <motion.div whileHover={{ y: -4 }}
                  className="bg-card rounded-2xl border border-border p-6 md:p-8 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-400/5 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl md:text-2xl font-black text-foreground">{exp.role}</h3>
                      <p className="text-cyan-400 font-bold text-sm mt-1">{exp.company}</p>
                    </div>
                    <span className="inline-flex self-start px-4 py-1.5 rounded-full bg-cyan-400/10 text-cyan-400 text-xs font-bold border border-cyan-400/20 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3 mb-5">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-3 text-muted-fg text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        {pt}
                      </li>
                    ))}
                    {exp.liveWork && (
                      <li className="flex items-start gap-3 text-muted-fg text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>
                          Selected Live Work:{" "}
                          {exp.liveWork.map((lw, k) => (
                            <span key={k}>
                              <a href={lw.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors">
                                {lw.name}
                              </a>
                              {k < exp.liveWork.length - 1 && " , "}
                            </span>
                          ))}
                        </span>
                      </li>
                    )}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, j) => (
                      <span key={j} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </Section>

        <div className="section-divider max-w-6xl mx-auto" />

        {/* ═══ SKILLS ═══ */}
        <Section id="skills">
          <Title tag="EXPERTISE" text="Technical Skills" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((category, idx) => (
              <motion.div key={category.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: idx * 0.15 }}
                className="bg-card rounded-[1.25rem] border border-border p-7 md:p-8 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-400/10 transition-all duration-300">
                <div className="flex items-center gap-4 mb-8">
                  {category.icon === "monitor" && <Monitor className="w-7 h-7 text-cyan-400" />}
                  {category.icon === "layers" && <Layers className="w-7 h-7 text-cyan-400" />}
                  {category.icon === "code" && <Code2 className="w-7 h-7 text-cyan-400" />}
                  <h3 className="text-xl font-black text-foreground">{category.title}</h3>
                </div>
                <div>
                  {category.skills.map((s, i) => (
                    <Skill key={s.n} name={s.n} level={s.l} delay={i * 0.1 + idx * 0.15} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        <div className="section-divider max-w-6xl mx-auto" />

        {/* ═══ PROJECTS ═══ */}
        <Section id="projects">
          <Title tag="Portfolio" text="Featured Projects" />

          {/* Filter Tabs */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex justify-center gap-3 mb-14 flex-wrap">
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${filter === f
                  ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-white shadow-lg shadow-cyan-400/25 scale-105"
                  : "bg-card text-muted-fg border border-border hover:border-accent/40 hover:text-foreground"
                  }`}>
                {f}
              </button>
            ))}
          </motion.div>

          {/* Project Cards */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredProjects.map((p, i) => (
              <motion.div key={p.t} variants={fadeUp} whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 300 }}
                layout
                className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-2xl hover:shadow-accent-glow transition-all duration-500">

                {/* Gradient Header with icon + title + category */}
                <div className={`h-52 bg-gradient-to-br ${p.g} relative overflow-hidden flex flex-col items-center justify-center p-6`}>
                  {/* Category badge top-left */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-sm text-white/90 text-xs font-bold uppercase tracking-wider border border-white/10">
                      {p.icon === "layers" ? <Layers className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" /> : p.icon === "monitor" ? <Monitor className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" /> : <Globe className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />}
                    </span>
                  </div>

                  {/* Center icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                    {p.icon === "layers" ? <Layers className="w-7 h-7 text-white" /> : p.icon === "monitor" ? <Monitor className="w-7 h-7 text-white" /> : <Globe className="w-7 h-7 text-white" />}
                  </div>

                  {/* Title overlay */}
                  <h3 className="text-white font-black text-lg text-center leading-tight">{p.t}</h3>
                  <span className="mt-2 text-white/60 text-xs font-bold uppercase tracking-widest">{p.cat} Project</span>

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                </div>

                {/* Card Body */}
                <div className="p-7">
                  {/* Title repeated for card body */}
                  <h3 className="text-lg font-black text-foreground mb-2 group-hover:text-accent transition-colors italic">{p.t}</h3>
                  <p className="text-muted-fg text-sm leading-relaxed mb-5">{p.d}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tech.map((t, j) => (
                      <span key={j} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-accent border border-accent/20">{t}</span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    {p.github ? (
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold text-muted-fg hover:text-foreground transition-colors">
                        <GithubIcon className="w-4 h-4" /> Source Code
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 text-sm font-bold text-muted-fg/40">
                        <GithubIcon className="w-4 h-4" /> Source Code
                      </span>
                    )}
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors">
                        Live Demo <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 text-sm font-bold text-muted-fg/40">
                        Live Demo <ExternalLink className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Section>

        <div className="section-divider max-w-6xl mx-auto" />

        {/* ═══ EDUCATION ═══ */}
        <Section id="education">
          <Title tag="My Journey" text="Education" />
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 md:-translate-x-px opacity-40" />
            {edu.map((e, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start mb-14 last:mb-0 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className={`md:w-1/2 pl-14 md:pl-0 ${i % 2 === 0 ? "md:pr-14 md:text-right" : "md:pl-14"}`}>
                  <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-card p-6 rounded-2xl border border-border hover:border-accent/40 hover:shadow-xl hover:shadow-accent-glow transition-all duration-300">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold mb-3">{e.yr}</span>
                    <h3 className="text-lg font-black text-foreground mb-1">{e.deg}</h3>
                    <p className="text-accent text-sm font-bold mb-2">{e.sch}</p>
                    <p className="text-muted-fg text-sm">{e.d}</p>
                  </motion.div>
                </div>
                <div className="absolute left-[13px] md:left-1/2 md:-translate-x-1/2 top-8 z-10">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 border-4 border-background shadow-lg shadow-indigo-500/40" />
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        <div className="section-divider max-w-6xl mx-auto" />

        {/* ═══ CONTACT ═══ */}
        <Section id="contact">
          <Title tag="Say Hello" text="Get In Touch" />
          <div className="max-w-xl mx-auto">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="gradient-border">
              <div className="bg-card rounded-[1.15rem] p-8 relative z-10">
                <form className="space-y-5" onSubmit={handleContactSubmit}>
                  {formStatus.success && <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-bold text-center">Message sent successfully!</div>}
                  {formStatus.error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold text-center">{formStatus.error}</div>}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div><label className="text-xs font-bold text-muted-fg uppercase tracking-widest mb-2 block">Name</label>
                      <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-foreground" placeholder="Your Name" disabled={formStatus.loading} /></div>
                    <div><label className="text-xs font-bold text-muted-fg uppercase tracking-widest mb-2 block">Email</label>
                      <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-foreground" placeholder="you@email.com" disabled={formStatus.loading} /></div>
                  </div>
                  <div><label className="text-xs font-bold text-muted-fg uppercase tracking-widest mb-2 block">Message</label>
                    <textarea rows="4" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none text-foreground" placeholder="Your message..." disabled={formStatus.loading} /></div>
                  <button type="submit" disabled={formStatus.loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold text-lg shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 transition-all flex justify-center items-center gap-2">
                    {formStatus.loading ? "Sending..." : "Send Message"} {!formStatus.loading && <Send className="w-5 h-5" />}
                  </button>
                </form>
              </div>
            </motion.div>
            <div className="flex justify-center gap-5 mt-12">
              {[
                { l: "GitHub", h: "https://github.com/Sanikajadhav147", s: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" /> },
                { l: "LinkedIn", h: "https://www.linkedin.com/in/sanika-jadhav-aa51453b8", s: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></> },
              ].map(x => (
                <a key={x.l} href={x.h} target="_blank" rel="noopener noreferrer" aria-label={x.l} className="p-4 rounded-2xl bg-muted text-muted-fg hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-110 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{x.s}</svg>
                </a>
              ))}
              <a href="sanikajadhav205@gmail.com" aria-label="Email" className="p-4 rounded-2xl bg-muted text-muted-fg hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-110 transition-all duration-300">
                <Mail className="w-[22px] h-[22px]" />
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-fg text-sm font-medium">© {new Date().getFullYear()} Sanika Jadhav · Built with Next.js & Framer Motion</p>
          <button onClick={() => go("home")} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-accent border border-accent/20 text-sm font-bold hover:scale-105 transition-all">↑ Back to top</button>
        </div>
      </footer>
    </div>
  );
}
