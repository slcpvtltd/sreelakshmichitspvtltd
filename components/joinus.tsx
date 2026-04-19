"use client"; // Required for useState

import { useState } from 'react';
import { Phone, ArrowRight, FileText, X } from 'lucide-react';
import ChitSchemes from './ChitSchemes';

export default function JoinUs() {
  const [showSchemes, setShowSchemes] = useState(false);

  return (
    <section id="contact" className="py-20 bg-[#EDF9FF] scroll-mt-10">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl font-light mb-8 text-[#505050]">
          <span className="text-[#0051A1] font-bold">Join Us</span> Today
        </h2>

        {/* Description */}
        <p className="text-[#505050] text-lg md:text-2xl leading-relaxed mb-12 mx-auto max-w-2xl">
          Whether you&apos;re saving for your family&apos;s future, looking for a reliable way to 
          grow your income, or simply want a partner you can trust — Sreelakshmi Chits 
          is here for you.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          {/* Primary Action: Call */}
          <a 
            href="tel:+917994384335" 
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#0051A1] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#003d7a] transition-all shadow-lg active:scale-95"
          >
            <Phone size={20} />
            Call Us: +91 7994384335
          </a>

          {/* Toggle Button for PDF Scheme */}
          <button 
            onClick={() => setShowSchemes(!showSchemes)}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-[#0051A1] border-2 border-[#0051A1] px-8 py-4 rounded-full font-semibold hover:bg-[#0051A1] hover:text-white transition-all shadow-md active:scale-95 group"
          >
            {showSchemes ? (
              <>
                <X size={20} /> Close Scheme
              </>
            ) : (
              <>
                <FileText size={20} /> Explore Our Chit Schemes
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        {/* Embedded PDF Component */}
        <ChitSchemes isVisible={showSchemes} />
        
        {/* Optional: Quick link to branches */}
        <div className="mt-12 flex justify-center">
          <a 
            href="#" 
            className="text-[#505050] text-sm font-medium border-b border-gray-400 hover:text-[#0051A1] hover:border-[#0051A1] transition-all"
          >
            Visit Our Branches Across Kerala
          </a>
        </div>
        
      </div>
    </section>
  );
}