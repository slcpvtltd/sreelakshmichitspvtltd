"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Our Story", href: "#" },
  { name: "Why Us", href: "#" },
  { name: "Why Chits", href: "#" },
  { name: "Our Team", href: "#" },
  { name: "Contact Us", href: "#" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white shadow-sm">
      <nav className="mx-auto flex items-center justify-between px-2 py-2 sm:px-8 md:px-9">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png" 
            alt="Sreelakshmi Chits"
            width={110}
            height={35}
            className="w-auto h-12 sm:h-10 md:h-14"
            priority
          />
        </Link>

        {/* Desktop Menu with Orange Underline */}
        <ul className="hidden items-center gap-3 md:gap-4 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="relative text-xs sm:text-sm font-medium text-black transition whitespace-nowrap px-1 py-1 group"
              >
                {link.name}
                {/* Orange underline on hover */}
                <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu with Orange Background on Hover */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col px-3 py-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="block text-sm font-medium text-black py-2.5 px-3 hover:bg-orange-50 hover:text-orange-600 rounded transition border-l-4 border-transparent hover:border-orange-500"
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