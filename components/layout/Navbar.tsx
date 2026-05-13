"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            Pixel<span className="text-violet-600">Studio</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`text-sm font-medium transition-colors duration-200 relative group ${pathname === link.href ? "text-violet-600" : "text-slate-600 hover:text-violet-600"}`}>
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-violet-600 transition-all duration-200 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link href="/contact" className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg">
            Get a Quote
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-700 hover:text-violet-600 transition-colors" aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} bg-white/95 backdrop-blur-md border-t border-slate-100`}>
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`block text-sm font-medium py-1 transition-colors duration-200 ${pathname === link.href ? "text-violet-600" : "text-slate-600 hover:text-violet-600"}`}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="block text-center bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 mt-2">
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}