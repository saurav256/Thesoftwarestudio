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

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-sm" : "bg-white"}`}>
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">
          <span className="text-2xl font-bold" style={{ color: "#4285F4" }}>T</span>
          <span className="text-2xl font-bold" style={{ color: "#EA4335" }}>h</span>
          <span className="text-2xl font-bold" style={{ color: "#FBBC05" }}>e</span>
          <span className="text-2xl font-bold" style={{ color: "#34A853" }}>S</span>
          <span className="text-2xl font-bold text-gray-800">oftware</span>
          <span className="text-2xl font-bold text-gray-800 ml-1">Studio</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`text-sm font-medium transition-colors duration-200 relative group ${pathname === link.href ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`}>
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-200 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <Link href="/contact" className="text-white text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-200" style={{ backgroundColor: "#4285F4" }}>
            Get a Quote
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-700">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-96" : "max-h-0"} bg-white border-t border-gray-100`}>
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`block text-sm font-medium py-1 ${pathname === link.href ? "text-blue-600" : "text-gray-600"}`}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="block text-center text-white text-sm font-medium px-6 py-2.5 rounded-full mt-2" style={{ backgroundColor: "#4285F4" }}>
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}