import Image from 'next/image';

export default function MalayalamBanner() {
  return (
    <section className="relative w-full overflow-hidden">
      
      {/* --- MOBILE VIEW --- */}
      <div 
        className="md:hidden relative w-full h-100 flex items-center justify-center px-8"
        style={{
          // A matching blue/teal gradient background
          background: 'linear-gradient(135deg, #003366 0%, #0051A1 50%, #007AB9 100%)'
        }}
      >
        {/* Transparent Text Image */}
        <div className="relative w-full h-full max-w-70">
          <Image
            src="/trustfactor1.png" 
            alt="വിശ്വസ്തം സുരക്ഷിതം സുനിശ്ചിതം"
            fill
            className="object-contain" 
            priority
          />
        </div>
      </div>

      {/* --- DESKTOP VIEW (Kept Exactly the Same) --- */}
      {/* <div className="hidden md:block relative w-full h-175">
        <Image
          src="/trustfactor.png" 
          alt="വിശ്വസ്തം സുരക്ഷിതം സുനിശ്ചിതം"
          fill
          className="object-cover"
          priority
        />
      </div> */}

      <div className="hidden md:block relative w-full aspect-16/7 lg:aspect-21/9">
        <Image
          src="/trustfactor.png" 
          alt="വിശ്വസ്തം സുരക്ഷിതം സുനിശ്ചിതം"
          fill
          className="object-cover"
          priority
        />
      </div>

    </section>
  );
}