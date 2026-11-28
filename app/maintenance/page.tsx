import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Under Maintenance | Sreelakshmi Chits",
  description: "Our website is currently under maintenance. We'll be back shortly.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-blue-50 px-4 py-12 text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-[#0051A1]">
        We&apos;ll Be Back Soon
      </h1>
      <p className="mt-3 text-xl md:text-2xl font-semibold text-gray-800">
        വെബ്സൈറ്റ് ഉടൻ തിരികെ വരും
      </p>
      <p className="mt-5 max-w-xl text-base md:text-lg text-gray-600">
        Our website is currently undergoing scheduled maintenance to serve you better.
      </p>
    </main>
  );
}
