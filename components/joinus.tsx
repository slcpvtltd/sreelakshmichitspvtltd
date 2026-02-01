import { Phone } from 'lucide-react';

export default function JoinUs() {
  return (
    <section id="contact" className="py-20 bg-[#EDF9FF] scroll-mt-10">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl font-light mb-8 text-[#505050]">
          <span className="text-[#0051A1]">Join Us</span> Today
        </h2>

        {/* Description */}
        <p className="text-[#505050] text-lg md:text-2xl leading-relaxed mb-10  mx-auto">
          Whether you&apos;re saving for your family&apos;s future, looking for a reliable way to 
          grow your income, or simply want a partner you can trust — Sreelakshmi Chits 
          is here for you.
        </p>

        {/* Main CTA Button */}
        <div className="flex justify-center mb-12">
          <a 
            href="tel:+917994384335" 
            className="flex items-center gap-3 bg-[#0051A1] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#003d7a] transition-all shadow-lg hover:shadow-xl"
          >
            <Phone size={20} />
            Call Us: +91 7994384335
          </a>
        </div>

        {/* Secondary Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
          <a 
            href="#" 
            className="text-[#0051A1] font-medium border-b border-transparent hover:border-[#0051A1] transition-all"
          >
            Visit Our Branches Across Kerala
          </a>
          <a 
            href="#" 
            className="text-[#0051A1] font-medium border-b border-transparent hover:border-[#0051A1] transition-all"
          >
            Explore Our Chit Schemes
          </a>
        </div>
        
      </div>
    </section>
  );
}