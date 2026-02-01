import Image from 'next/image';
import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id='hero' className="relative w-full min-h-150 flex flex-col md:flex-row items-center overflow-hidden bg-[#0051A1] scroll-mt-20">
      
      {/* 1. Image Section: Top on Mobile, Right on Desktop */}
      <div className="relative w-full h-75 md:absolute md:right-0 md:top-0 md:w-2/3 md:h-full order-1 md:order-2">
        {/* Gradient for Desktop (Left to Right) */}
        <div className="hidden md:block absolute inset-0 z-10 bg-linear-to-r from-[#0051A1] via-[#0051A1]/40 to-transparent" />
        
        {/* Gradient for Mobile (Bottom to Top) - Creates the smooth blend into the blue content */}
        <div className="block md:hidden absolute inset-0 z-10 bg-linear-to-t from-[#0051A1] via-transparent to-transparent" />
        
        <Image
          src="/hero.png" 
          alt="Happy customers"
          fill
          className="object-cover object-top md:object-center"
          priority
        />
      </div>

      {/* 2. Content Section: Bottom on Mobile, Left on Desktop */}
      <div className="relative w-full md:h-full flex items-center z-20 order-2 md:order-1 -mt-10 md:mt-0">
        <div className="container mx-auto px-6 md:px-12">
          {/* Card-like feel on mobile for extra "pop" */}
          <div className="max-w-xl bg-[#0051A1] md:bg-transparent pt-6 pb-12 md:py-0">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-[1.2] mb-8">
              Years of Trust,<br />
              Togetherness &<br />
              <span className="text-blue-200">Transforming Dreams</span>
            </h1>
           <a 
            href="tel:+917994384335" 
            className="w-full sm:w-auto"
          >
            <button className="group flex items-center gap-3 bg-white text-[#0051A1] px-8 py-4 rounded-full font-bold shadow-2xl hover:bg-blue-50 transition-all active:scale-95 w-full sm:w-auto justify-center">
              <div className="bg-[#0051A1] text-white p-1.5 rounded-full group-hover:rotate-12 transition-transform">
                <Phone size={16} fill="currentColor" />
              </div>
              Call Us to Know More
            </button>
          </a>
          </div>
        </div>
      </div>

      {/* Optional: Design element - Decorative white line/wave for mobile */}
      <div className="md:hidden absolute top-65 left-0 w-full h-10 bg-[#0051A1] rounded-t-[40px] z-10" />
    </section>
  );
}