import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  const links = [
    "home",
    "services",
    "about",
    "portfolio",
    "process",
    "pricing",
    "testimonials",
    "faq",
    "contact",
  ];

  // Smooth scroll
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      links.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop - 120;
          if (window.scrollY >= top) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-white/10 z-50">
      <div className="flex items-center justify-between px-6 md:px-20 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-cyan-400">
          My Business
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-sm text-white/70">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => scrollToSection(link)}
              className={`cursor-pointer capitalize transition ${
                active === link
                  ? "text-cyan-400"
                  : "hover:text-cyan-300"
              }`}
            >
              {link}
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-4 space-y-3">
          {links.map((link) => (
            <div
              key={link}
              onClick={() => scrollToSection(link)}
              className={`cursor-pointer capitalize ${
                active === link ? "text-cyan-400" : "text-white/70"
              }`}
            >
              {link}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
