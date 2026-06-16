'use client'
import { useState, useEffect, useRef } from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import {
  FaFire, FaChartLine, FaNewspaper, FaEnvelope,
  FaShieldHalved, FaSun, FaMoon,
} from "react-icons/fa6";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navRef = useRef(null);

  // Page load এ theme detect করুন
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  // Outside click → popup বন্ধ
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Theme toggle — localStorage এ save করুন
  const handleThemeToggle = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const menuItems = [
    { label: "Top news",       icon: <FaFire />,         href: "/top-news",       },
    { label: "Trending",       icon: <FaChartLine />,    href: "/trending",        },
    { label: "News",           icon: <FaNewspaper />,    href: "/news",             },
    { label: "Contact",        icon: <FaEnvelope />,     href: "/contact",        mobileOnly: false },
    { label: "Privacy policy", icon: <FaShieldHalved />, href: "/privacy-policy", mobileOnly: false },
  ];

  return (
    <nav
      ref={navRef}
      className="navbar-bg fixed top-0 left-0 w-full flex justify-between items-center px-6 py-3 z-[99]"
    >
      <img className="w-[180px]" src="./techGhan.png" alt="TechGhan" />

      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Menu"
        style={{ color: "var(--text-primary)" }}
        className="text-2xl cursor-pointer p-1 rounded-md transition-colors hover:opacity-70"
      >
        <FaBarsStaggered
          className={`transition-transform duration-300 ${open ? "rotate-90" : "rotate-0"}`}
        />
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+8px)] right-4 w-[320px] rounded-xl overflow-hidden origin-top-right z-[100]"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            boxShadow: "var(--shadow-md)",
            animation: "popIn 0.2s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <p className="text-[11px] font-medium uppercase tracking-widest px-4 pt-3 pb-1"
            style={{ color: "var(--text-muted)" }}>
            Browse
          </p>

          {menuItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${item.mobileOnly ? "md:hidden" : ""}`}
              style={{ color: "var(--text-primary)" }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
            >
              <span style={{ color: "var(--text-muted)" }} className="text-base">{item.icon}</span>
              {item.label}
              {item.mobileOnly && (
                <span className="tag ml-auto">mobile</span>
              )}
            </a>
          ))}

          <hr style={{ borderColor: "var(--border-color)" }} className="my-1" />

          {/* Dark / Light mode toggle */}
          <div className="flex items-center justify-between px-4 py-2.5 ">
            <div className="flex cursor-pointer items-center gap-3 text-sm" style={{ color: "var(--text-primary)" }}>
              <span style={{ color: "var(--text-muted)" }} className="text-base">
                {darkMode ? <FaSun /> : <FaMoon />}
              </span>
              {darkMode ? "Light mode" : "Dark mode"}
            </div>

            <button
              onClick={handleThemeToggle}
              aria-label="Toggle dark mode"
              className="relative w-12 h-6 rounded-full transition-colors duration-300"
              style={{ backgroundColor: darkMode ? "var(--accent)" : "var(--border-color)" }}
            >
              <span
                className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center text-[11px] shadow-sm transition-all duration-300"
                style={{ transform: darkMode ? "translateX(22px)" : "translateX(0)" }}
              >
                {darkMode
                  ? <FaMoon style={{ color: "var(--accent)" }} />
                  : <FaSun className="text-yellow-400" />}
              </span>
            </button>
          </div>

          <hr style={{ borderColor: "var(--border-color)" }} className="my-1" />

          <p className="text-[11px] font-medium uppercase tracking-widest px-4 pt-2 pb-1"
            style={{ color: "var(--text-muted)" }}>
            Owner
          </p>
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium"
              style={{ backgroundColor: "var(--accent-light)", color: "var(--accent)" }}>
              TG
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                TechGhan Media
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Founded 2020 · Dhaka, BD
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;