import Image from 'next/image';
import Link from 'next/link';
import { Mail, PhoneCall } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0079B8] text-white pt-16 pb-8  ">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Logo and About */}
          <div className="flex flex-col space-y-6">
            <div className="relative w-48 h-16">
              <Image 
                src="/logo.png" 
                alt="Mannar Sreelakshmi Chits Pvt Ltd" 
                fill 
                className="object-contain object-left"
              />
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Trusted Chit Fund & Financial Services in Kerala helping you save smart 
              and grow strong with transparent and flexible financial solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:underline opacity-90">Home</Link></li>
              <li><Link href="#vision" className="hover:underline opacity-90">Our Story</Link></li>
              <li><Link href="#WhyChits" className="hover:underline opacity-90">Why Chits</Link></li>
              <li><Link href="#contact" className="hover:underline opacity-90">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <PhoneCall size={18} />
                <a href="tel:+917994384335" className="hover:text-blue-200 transition-colors">
                  Call us: +91 7994384335
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1" />
                <a href="mailto:mannarsreelakshmichits@gmail.com" className="hover:text-blue-200 transition-colors break-all">
                  Email: mannarsreelakshmichits@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 text-center text-xs opacity-70">
          <p>© {new Date().getFullYear()} Mannar Sreelakshmi Chits Pvt Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}