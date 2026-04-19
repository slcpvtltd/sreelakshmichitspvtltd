"use client";

import { Download, ChevronRight, FileText } from 'lucide-react';

// Data for mobile cards
const mobileSchemes = [
  { title: "5 LAKHS", inst: "₹18,750 - ₹25,000", auction: "₹3,50,000 - ₹4,75,000", color: "bg-blue-600" },
  { title: "3 LAKHS", inst: "₹11,250 - ₹15,000", auction: "₹2,10,000 - ₹2,85,000", color: "bg-blue-500" },
  { title: "2 LAKHS", inst: "₹7,500 - ₹10,000", auction: "₹1,40,000 - ₹1,90,000", color: "bg-sky-600" },
  { title: "1 LAKH", inst: "₹3,750 - ₹5,000", auction: "₹70,000 - ₹95,000", color: "bg-sky-500" },
];

export default function ChitSchemes({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;

  return (
    <div className="mt-8 w-full animate-in fade-in slide-in-from-bottom-5 duration-500">
      
      {/* MOBILE VIEW */}
      <div className="block md:hidden space-y-6">
        
        {/* Direct Download Button for Mobile */}
        <a 
          href="/chitty-scheme.pdf" 
          download="Sreelakshmi_Chitty_Schemes.pdf"
          className="flex items-center justify-between bg-white border-2 border-[#0051A1] text-[#0051A1] p-4 rounded-2xl shadow-md active:scale-95 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Download size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">Download Full Scheme</p>
              <p className="text-[10px] opacity-70">PDF Format • 20 Months Data</p>
            </div>
          </div>
          <ChevronRight size={18} />
        </a>

        {/* Swipeable Cards */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {mobileSchemes.map((scheme, i) => (
            <div 
              key={i} 
              className={`snap-center shrink-0 w-[85%] ${scheme.color} text-white p-6 rounded-3xl shadow-xl`}
            >
              <h3 className="text-2xl font-bold mb-4 border-b border-white/20 pb-2">{scheme.title}</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-blue-100 text-xs uppercase">Installment Range</p>
                  <p className="text-xl font-semibold">{scheme.inst}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-xs uppercase">Auction Range</p>
                  <p className="text-xl font-semibold">{scheme.auction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP VIEW */}
      <div className="hidden md:block">
        <div className="relative w-full aspect-video max-h-[700px] border-2 border-gray-200 rounded-3xl overflow-hidden shadow-2xl">
          <iframe 
            src="/chitty-scheme.pdf#toolbar=1" 
            className="w-full h-full border-none"
            title="Sreelakshmi Chitty Scheme"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <a 
            href="/chitty-scheme.pdf" 
            download 
            className="flex items-center gap-2 text-[#0051A1] font-bold hover:underline"
          >
            <Download size={18} /> Download Detailed PDF
          </a>
        </div>
      </div>
      
    </div>
  );
}
