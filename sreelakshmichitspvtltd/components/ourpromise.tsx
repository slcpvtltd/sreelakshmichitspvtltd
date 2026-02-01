import Image from 'next/image';

export default function OurPromise() {
  return (
    <section className="relative w-full overflow-hidden">
      
      {/* --- MOBILE VIEW --- */}
      <div className="md:hidden relative w-full h-112.5 flex items-center justify-center">
        {/* The Handshake Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hand-shake.png" 
            alt="Handshake"
            fill
            className="object-cover"
            priority
          />
       
          <div className="absolute inset-0 bg-black/40 z-10" />
        </div>

        {/* Mobile Content */}
        <div className="relative z-20 text-center px-6">
          <p className="text-blue-800 text-xl font-bold uppercase tracking-widest mb-2">
            Our Promise to You
          </p>
          <h2 className="text-white text-3xl font-bold leading-tight">
            More Than Just Savings <br />
            — It&apos;s a Relationship
          </h2>
        </div>
      </div>

      {/* --- DESKTOP VIEW --- */}
      <div className="hidden md:block relative w-full h-125 lg:h-150">
        <Image
          src="/ourpromise.png" 
          alt="Our Promise to You"
          fill
          className="object-cover"
          priority
        />
      </div>

    </section>
  );
}