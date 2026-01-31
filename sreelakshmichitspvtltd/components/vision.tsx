import Image from 'next/image';

export default function VisionSection() {
  return (
    <section 
      className="relative w-full py-12 md:py-24 overflow-hidden"
      style={{
        // This replicates the exact color flow: Peach -> White -> Soft Blue
        background: 'linear-gradient(105deg, #fdf2d5 0%, #ffffff 40%, #d1e9ff 100%)'
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center">
          
          {/* Text Section */}
          <div className="w-full md:w-1/2 z-10 text-left">
            <h2 className="text-[#0051A1] text-3xl md:text-5xl font-bold leading-tight mb-6">
              Rooted in Vision,<br /> Built on Trust
            </h2>
            
            <div className="max-w-xl space-y-6 text-gray-700 text-sm md:text-base leading-relaxed">
              <p>
                What started as a humble initiative has grown into a trusted financial 
                partner for families, small businesses, and individuals from all walks of 
                life. Through Bindu Kalarickal leadership, unwavering dedication, and 
                the unshakeable trust of our customers, Sreelakshmi Chits has 
                flourished into more than just a chit fund company.
              </p>
              <p>
                Over the past 17 years, we&apos;ve consistently delivered value, upheld 
                transparency, and nurtured a culture of respect and care. Every 
                decision we make is guided by our core belief: our customers always 
                come first.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="w-full md:w-1/2 relative mt-8 md:mt-0 flex justify-end">
            {/* The image should be a transparent PNG for the best effect */}
            <div className="relative w-full aspect-[4/5] md:aspect-square max-w-[500px]">
              <Image
                src="/image.png" 
                alt="Founder"
                fill
                className="object-contain object-right-bottom"
                priority
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}