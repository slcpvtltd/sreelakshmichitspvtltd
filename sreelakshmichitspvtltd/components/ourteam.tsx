import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

export default function OurTeam() {
  const team = [
    { name: "Bindu K C", role: "Director", img: "/Bindu.png" },
    { name: "Ramesh K K", role: "Director", img: "/Ramesh.png" },
    { name: "Akash Ramesh", role: "Director", img: "/Akash.png" },
    { name: "Arjun Ramesh", role: "Director", img: "/Arjun.png" },
  ];

  return (
    <section id="team" className="py-16 md:py-24 bg-white scroll-mt-10">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Section Heading */}
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-16">
          Guided by <span className="text-[#0051A1]">Experience.</span> Driven by <span className="text-[#0051A1]">Values.</span>
        </h2>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-4xl border border-[#0051A1]/30 bg-white flex flex-col items-center text-center transition-all hover:shadow-xl hover:border-[#0051A1]"
            >
              {/* Profile Image Container */}
              <div className="relative w-32 h-32 mb-6 overflow-hidden rounded-full border-2 border-gray-100 shadow-inner">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>

              {/* Name and Role */}
              <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
              <p className="text-gray-500 text-sm mb-6">{member.role}</p>

              {/* Bio Link */}
              <a 
                href="/bio" 
                className="flex items-center gap-1 text-[#0051A1] text-sm font-semibold hover:underline"
              >
                Bio <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}