"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Our Story", href: "#vision" },
  { name: "Why Us", href: "#Whyus" },
  { name: "Why Chits", href: "#WhyChits" },
  { name: "Our Team", href: "#team" },
  { name: "Contact Us", href: "#contact" }, 
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white shadow-sm ">
      
      <nav className="mx-auto flex items-center justify-between px-4 py-4 sm:px-8 md:px-12">
        {/* Logo */}
        <Link href="#hero" className="flex items-center">
          <Image
            src="/logo.png" 
            alt="Sreelakshmi Chits"
            width={150} 
            height={50}
            className="w-auto h-12 md:h-16" 
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="relative text-xl font-normal text-black transition whitespace-nowrap px-1 py-1 group"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <ul className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="block text-base font-medium text-black py-4 px-3 hover:bg-orange-50 hover:text-orange-600 rounded transition"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}