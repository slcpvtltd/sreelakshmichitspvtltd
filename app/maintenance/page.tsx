import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MapPin, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Under Maintenance | Sreelakshmi Chits",
  description: "Our website is currently under maintenance. We'll be back shortly.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-blue-50 px-4 py-12 text-center">
      <Image
        src="/logo.png"
        alt="Sreelakshmi Chits"
        width={220}
        height={80}
        className="w-auto h-16 md:h-20"
        priority
      />

      <div className="mt-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#0051A1]/10">
        <Wrench className="h-8 w-8 text-[#0051A1]" aria-hidden="true" />
      </div>

      <h1 className="mt-6 text-3xl md:text-5xl font-bold text-[#0051A1]">
        We&apos;ll Be Back Soon
      </h1>
      <p className="mt-3 text-xl md:text-2xl font-semibold text-gray-800">
        വെബ്സൈറ്റ് ഉടൻ തിരികെ വരും
      </p>
      <p className="mt-5 max-w-xl text-base md:text-lg text-gray-600">
        Our website is currently undergoing scheduled maintenance to serve you better.
        Our office remains open — please reach us directly for any assistance.
      </p>

      <div className="mt-10 w-full max-w-md rounded-2xl border border-blue-100 bg-white p-6 shadow-sm text-left space-y-4">
        <a
          href="tel:+917994384335"
          className="flex items-center gap-3 text-gray-800 hover:text-[#0051A1]"
        >
          <Phone className="h-5 w-5 shrink-0 text-[#0051A1]" aria-hidden="true" />
          <span className="font-medium">+91 79943 84335</span>
        </a>
        <div className="flex items-start gap-3 text-gray-700">
          <MapPin className="h-5 w-5 shrink-0 text-[#0051A1] mt-0.5" aria-hidden="true" />
          <span>
            Building No 429, Ward No 16, Kayamkulam - Thiruvalla Hwy, Mannar,
            Alappuzha, Kerala 689622
          </span>
        </div>
        <p className="text-sm text-gray-500 pl-8">Mon – Sat, 9:30 AM – 3:30 PM</p>
      </div>

      <p className="mt-10 text-sm text-gray-400">
        © {new Date().getFullYear()} Sreelakshmi Chits And Finance
      </p>
    </main>
  );
}
