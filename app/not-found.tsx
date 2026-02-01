'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NotFound() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // 1. Setup the countdown interval for the UI
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // 2. Setup the redirect timeout
    const timeout = setTimeout(() => {
      router.push('/');
    }, 3000);

    // Cleanup timers if the user leaves the page manually
    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <h1 className="text-9xl font-bold text-[#0051A1]">404</h1>
      <h2 className="text-2xl md:text-4xl font-semibold text-gray-800 mt-4">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-600 mt-4 text-lg">
        The page you are looking for doesn't exist or has been moved.
      </p>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-[#0051A1] font-medium">
          Redirecting to Home in <span className="text-2xl font-bold">{countdown}</span> seconds...
        </p>
      </div>

      <Link 
        href="/"
        className="mt-8 text-sm font-semibold text-[#0051A1] underline hover:text-blue-800"
      >
        Click here if you aren't redirected automatically
      </Link>
    </div>
  );
}