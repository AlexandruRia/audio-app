"use client";

import Link from "next/link";

const navLinks = [
  { label: "Features", href: "#features", active: true },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Header() {
  return (
    <header className="bg-zinc-950/70 backdrop-blur-xl top-0 sticky z-50 shadow-[0px_20px_40px_rgba(0,0,0,0.4)]">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-serif italic text-amber-200">
          The Cinematic Library
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`transition-colors duration-300 font-label text-xs uppercase tracking-widest ${
                link.active
                  ? "text-amber-200 border-b border-amber-200/30 pb-1 hover:text-amber-100"
                  : "text-zinc-400 hover:text-amber-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-semibold px-6 py-2 rounded-xl active:scale-95 duration-200 transition-all">
          Get Started
        </button>
      </div>
    </header>
  );
}
