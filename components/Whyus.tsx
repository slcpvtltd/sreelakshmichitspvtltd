export default function WhyUs() {
  const cards = [
    {
      title: "Trust That's Time-Tested",
      desc: "We don't just manage your money — we protect your trust. With a 17-year track record of ethical, transparent operations and loyal customer relationships, we're proud to say that trust is our strongest currency."
    },
    {
      title: "Customer-Centric in Every Sense",
      desc: "We are not a faceless financial institution. We know your name, your goals, and your story. Our team is deeply committed to listening, guiding, and serving you like family."
    },
    {
      title: "The Joy of Saving — Made Simple",
      desc: "Chits are an easy, disciplined, and joyful way to save. Whether it's for a child's education, a dream wedding, home renovation, or a rainy day, chits offer a flexible and supportive way to build towards your dreams."
    },
    {
      title: "Empowering the Common Man",
      desc: "Our chit schemes are tailored for small traders, salaried professionals, homemakers, and entrepreneurs. With affordable instalments, minimal documentation, and personal assistance, we make saving convenient and practical."
    }
  ];

  return (
    <section id="Whyus" className="py-16 md:py-24 bg-white scroll-mt-20 md:scroll-mt-24">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#505050]">
            <span className="text-[#0051A1]">Why</span> Sreelakshmi Chits?
          </h2>
          <p className="text-[#505050] leading-relaxed md:text-2xl">
            Because Your Dreams Deserve a Simple & Honest Path
          </p>
          <p className="text-[#505050] leading-relaxed md:text-2xl">
            When it comes to saving money or planning for the future, many traditional 
            financial systems can feel overwhelming, impersonal, or inaccessible. 
            But at Sreelakshmi Chits, we do things differently.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="p-8 rounded-4xl border border-gray-200 flex flex-col items-center text-center hover:shadow-lg transition-shadow bg-white"
            >
              <h3 className="text-[#0051A1] text-xl md:text-2xl font-bold mb-6 min-h-15 flex items-center">
                {card.title}
              </h3>
              <p className="text-[#505050] text-base md:text-xl leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}