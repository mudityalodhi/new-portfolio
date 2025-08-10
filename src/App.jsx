import React, { useEffect, useState, useRef } from "react";

export default function PortfolioApp() {
  // Theme (dark/light)
  const [dark, setDark] = useState(() => {
    try {
      const ls = localStorage.getItem("ml_theme");
      if (ls) return ls === "dark";
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("ml_theme", dark ? "dark" : "light");
    } catch (e) { }
  }, [dark]);

  // Mobile nav
  const [menuOpen, setMenuOpen] = useState(false);

  // Scrollspy
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[data-section]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { root: null, rootMargin: "0px", threshold: 0.55 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "youtube", label: "YouTube" },
    { id: "contact", label: "Contact" },
  ];

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }

  // Sample data - replace with your real content
  const projects = [
    {
      id: 1,
      title: "ATM Console Project (Java)",
      desc: "A beginner-friendly console app showcasing OOP and exception handling.",
      tags: ["Java", "OOP", "Console"],
      img: "https://images.unsplash.com/photo-1526378720920-6c4cfb2f5b1d?auto=format&fit=crop&w=800&q=60",
      link: "#",
    },
    {
      id: 2,
      title: "Portfolio Website (React + Tailwind)",
      desc: "This portfolio with dark mode and responsive UI.",
      tags: ["React", "Tailwind", "Responsive"],
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60",
      link: "#",
    },
  ];

  const skills = [
    { name: "Java", pct: 85 },
    { name: "JavaScript", pct: 75 },
    { name: "React", pct: 70 },
    { name: "Node.js", pct: 60 },
    { name: "Tailwind CSS", pct: 80 },
  ];

  const testimonials = [
    {
      id: 1,
      author: "Amit Sharma",
      quote: "Muditya's content helped me start my journey. Simple and real.",
    },
    {
      id: 2,
      author: "Priya Verma",
      quote: "Clear communication and practical examples — highly recommend!",
    },
  ];

  // Testimonial carousel
  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setTIndex((i) => (i + 1) % testimonials.length),
      4500
    );
    return () => clearInterval(t);
  }, []);

  // Contact form (frontend-only)
  const nameRef = useRef();
  const emailRef = useRef();
  const msgRef = useRef();

  function handleContact(e) {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const msg = msgRef.current.value.trim();
    if (!name || !email || !msg) {
      alert("Please fill all fields.");
      return;
    }
    // For now just show a friendly message. Integrate with Netlify Forms / Email API later.
    alert(`Thanks ${name}! Message received. (This is a demo handler)`);
    e.target.reset();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="bg-white/60 dark:bg-gray-800/60 backdrop-blur rounded-2xl shadow-md p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollToId("home")}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold shadow">
                  ML
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold">Muditya Lodhi</div>
                  <div className="text-xs">Self-help • Motivation</div>
                </div>
              </button>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {navItems.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollToId(n.id)}
                  className={`text-sm font-medium py-2 px-3 rounded-md ${active === n.id
                      ? "bg-indigo-500 text-white"
                      : "hover:bg-gray-200/50 dark:hover:bg-white/5"
                    }`}
                >
                  {n.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle theme"
                className="p-2 rounded-md hover:bg-gray-200/50 dark:hover:bg-white/5"
              >
                {dark ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M17.293 13.293a8 8 0 01-10.586-10.586A8.001 8.001 0 1017.293 13.293z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 2.03a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.708-.707a1 1 0 010-1.414zM18 9a1 1 0 110 2h-1a1 1 0 110-2h1zM5.636 4.636a1 1 0 011.414 0L7.757 5.45a1 1 0 01-1.414 1.414L5.636 6.05a1 1 0 010-1.414zM4 9a1 1 0 110 2H3a1 1 0 110-2h1z" />
                    <path d="M10 5a5 5 0 100 10A5 5 0 0010 5z" />
                  </svg>
                )}
              </button>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setMenuOpen((m) => !m)}
                  className="p-2 rounded-md hover:bg-gray-200/50 dark:hover:bg-white/5"
                >
                  {menuOpen ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </nav>

          {/* Mobile nav panel */}
          {menuOpen && (
            <div className="mt-2 md:hidden">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur rounded-2xl p-4 flex flex-col gap-2">
                {navItems.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => scrollToId(n.id)}
                    className={`text-left p-3 rounded-md w-full ${active === n.id
                        ? "bg-indigo-500 text-white"
                        : "hover:bg-gray-200/50 dark:hover:bg-white/5"
                      }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="pt-28">
        {/* HERO */}
        <section
          id="home"
          data-section
          className="min-h-[70vh] flex items-center"
        >
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
                Hey, main hoon{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-pink-500">
                  Muditya Lodhi
                </span>
              </h1>
              <p className="mt-4 text-lg sm:text-xl max-w-xl">
                Self-help creator • Motivational guides • Practical life
                solutions. Main aam zindagi ke complex problems ko simple bana
                deta hoon.
              </p>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={() => scrollToId("projects")}
                  className="px-5 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:scale-[1.01] transition-transform"
                >
                  Dekho Projects
                </button>
                <button
                  onClick={() => scrollToId("contact")}
                  className="px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700"
                >
                  Baat Karein
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3 text-sm">
                <div className="text-xs uppercase text-gray-500">
                  Featured on
                </div>
                <div className="flex gap-3 items-center">
                  <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded">
                    YouTube
                  </div>
                  <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded">
                    LinkedIn
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-full max-w-md relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=60"
                    alt="profile"
                    className="w-full h-80 object-cover"
                  />
                </div>

                <div className="absolute -bottom-6 left-6 bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="font-semibold">Let's build clarity ✨</div>
                  <div className="text-xs text-gray-500">
                    Available for collaborations & coaching
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" data-section className="py-20">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 flex justify-center">
              <div className="w-56 h-56 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
                <img
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=60"
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold">About Me</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl">
                Main Muditya — YouTube creator aur learner. Mera goal simple
                hai: complex life topics ko asaan aur actionable banane ka. Main
                projects banata hoon jisme coding, psychology aur personal
                growth mix hoti hai.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
                  <div className="text-sm font-semibold">Experience</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Learning & creating since 2020
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
                  <div className="text-sm font-semibold">Focus</div>
                  <div className="text-xs text-gray-500 mt-1">
                    YouTube scripts, Java projects, MERN mini builds
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          data-section
          className="py-16 bg-gray-50 dark:bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Skills</h3>
            <p className="text-gray-500 dark:text-gray-300 mt-2 max-w-2xl">
              Technical skills with honesty. I keep improving every month.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((s) => (
                <div
                  key={s.name}
                  className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex justify-between items-center">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-sm text-gray-500">{s.pct}%</div>
                  </div>
                  <div className="w-full h-3 rounded-full bg-gray-200 dark:bg-gray-700 mt-3 overflow-hidden">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" data-section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Projects</h3>
            <p className="text-gray-500 dark:text-gray-300 mt-2 max-w-2xl">
              Chote, useful projects — each with a clear learning goal.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="group rounded-2xl overflow-hidden shadow hover:shadow-2xl transition-shadow bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
                >
                  <div className="relative">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <div className="font-semibold text-lg">{p.title}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-300 mt-2">
                      {p.desc}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <div
                          key={t}
                          className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded"
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={p.link}
                        className="text-sm font-medium px-4 py-2 rounded bg-indigo-600 text-white"
                      >
                        View
                      </a>
                      <button
                        onClick={() =>
                          alert("Open project details - replace with link")
                        }
                        className="text-sm px-4 py-2 rounded border"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* YOUTUBE */}
        <section
          id="youtube"
          data-section
          className="py-16 bg-gray-50 dark:bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">YouTube</h3>
            <p className="text-gray-500 dark:text-gray-300 mt-2 max-w-2xl">
              Latest video and short picks — simple, emotional and actionable.
            </p>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="aspect-w-16 aspect-h-9">
                {/* Replace the src with your actual YouTube embed */}
                <iframe
                  title="YouTube video"
                  src="https://www.youtube.com/embed/F6Hw5pN6-oQ"
                  className="w-full h-64 rounded-lg shadow"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div>
                <h4 className="font-semibold">Why my videos?</h4>
                <p className="text-gray-500 dark:text-gray-300 mt-2">
                  Short, honest, and directly applicable content. Har video ka
                  goal—you take one practical step today.
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="#"
                    className="px-4 py-2 rounded bg-red-600 text-white font-medium"
                  >
                    YouTube Channel
                  </a>
                  <a href="#" className="px-4 py-2 rounded border">
                    View Shorts
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 className="text-2xl font-bold">Testimonials</h3>
            <div className="mt-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow border border-gray-100 dark:border-gray-700">
              <div className="italic">"{testimonials[tIndex].quote}"</div>
              <div className="mt-4 font-semibold">
                - {testimonials[tIndex].author}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          data-section
          className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900/20 dark:to-gray-900"
        >
          <div className="max-w-3xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Contact</h3>
            <p className="text-gray-500 dark:text-gray-300 mt-2">
              Collaborations, coaching, or just a hello — drop a message.
            </p>

            <form
              onSubmit={handleContact}
              className="mt-6 grid grid-cols-1 gap-4"
            >
              <input
                ref={nameRef}
                placeholder="Your name"
                className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              />
              <input
                ref={emailRef}
                placeholder="Email"
                className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              />
              <textarea
                ref={msgRef}
                placeholder="Message"
                rows={6}
                className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              />
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-5 py-3 rounded-lg bg-indigo-600 text-white font-semibold"
                >
                  Send Message
                </button>
                <div className="text-sm text-gray-500">
                  Or email:{" "}
                  <span className="font-medium">hello@muditya.com</span>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm">
              © {new Date().getFullYear()} Muditya Lodhi. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm">
                Privacy
              </a>
              <a href="#" className="text-sm">
                Terms
              </a>
              <a href="#" className="text-sm">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
