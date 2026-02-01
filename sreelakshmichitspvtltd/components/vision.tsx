import Image from 'next/image';

export default function VisionSection() {
  return (
    <section 
    id='vision'
      className="relative w-full overflow-hidden scroll-mt-8"
      style={{
        background: 'linear-gradient(105deg, #fdf2d5 0%, #ffffff 40%, #d1e9ff 100%)'
      }}
    >
      {/* --- MOBILE VIEW (Visible on small screens, hidden on MD+) --- */}
      <div className="flex flex-col md:hidden">
        <div className="px-6 pt-12">
          <h2 className="text-[#0051A1] text-3xl font-bold leading-tight mb-6">
            Rooted in Vision,<br /> Built on Trust
          </h2>
          <div className="space-y-4 text-gray-700 text-sm leading-relaxed mb-8">
            <p>
             What started as a humble initiative has grown into a trusted financial partner for 
             families, small businesses, and individuals from all walks of life. Through Bindu Kalarickal 
             leadership, unwavering dedication, and the unshakeable trust of our customers, Sreelekshmi Chits has 
             flourished into more than just a chit fund company. It has become a 
             community built on hope, honesty, and shared growth.
            </p>
            <p>
              Over the past 17 years, we&apos;ve consistently delivered value, upheld 
              transparency, and nurtured a culture of respect and care. Every 
              decision we make is guided by our core belief: our customers always 
              come first.
            </p>
          </div>
        </div>

        {/* Mobile-only Image: Set to bottom with zero margin/padding */}
        <div className="relative w-full h-95 mt-auto">
          <Image
            src="/image.png"
            alt="Founder"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* --- DESKTOP VIEW (Hidden on small screens, visible on MD+) --- */}
      <div className="hidden md:flex container mx-auto px-12 max-w-7xl items-end">
        <div className="w-1/2 py-24 z-10">
          <h2 className="text-[#0051A1] text-5xl font-bold leading-tight mb-6">
            Rooted in Vision,<br /> Built on Trust
          </h2>
          <div className="max-w-xl space-y-6 text-gray-700 text-xl leading-relaxed">
            <p>
              What started as a humble initiative has grown into a trusted financial 
              partner for families, small businesses, and individuals from all walks of 
              life. Through Bindu Kalarickal leadership, unwavering dedication, and 
              the unshakeable trust of our customers, Sreelakshmi Chits has 
              flourished into more than just a chit fund company. It has become a 
             community built on hope, honesty, and shared growth.
            </p>
            <p>
              Over the past 17 years, we&apos;ve consistently delivered value, upheld 
              transparency, and nurtured a culture of respect and care. Every 
              decision we make is guided by our core belief: our customers always 
              come first.
            </p>
          </div>
        </div>

        <div className="w-1/2 relative flex justify-end items-end h-150 lg:h-162.5">
          <Image
            src="/image.png"
            alt="Founder"
            fill
            className="object-contain object-bottom-right"
            priority
          />
        </div>
      </div>
    </section>
  );
}