'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { animate, scroll } from 'motion';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [source, setSource] = useState('oracle');
  const [target, setTarget] = useState('snowflake');
  const router = useRouter();

  useEffect(() => {
    // Fade-in for sections
    document.querySelectorAll<HTMLElement>('.animate-section').forEach((el) => {
      scroll(
        animate(el, { opacity: [100, 1], y: [100, 1] }, { duration: 0.8, easing: 'ease-out' })
      );
    });

    // Parallax for hero image
    const heroImg = heroRef.current?.querySelector<HTMLElement>('.hero-image');
    if (heroImg) {
      scroll(
        animate(
          heroImg,
          { transform: ['translateY(0px)', 'translateY(80px)'] },
          { easing: 'ease-out' }
        ),
        { offset: ['start start', 'end start'] }
      );
    }
  }, []);

  const handleApply = () => {
    setIsModalOpen(false);
    router.push('./migrate');
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-[110vh] items-center justify-center bg-gradient-to-b from-blue-500 to-teal-500"
        aria-label="Hero"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/Virtual_background-2.jpg"
            alt="Abstract data migration visualization"
            fill
            className="hero-image object-cover opacity-30"
            priority
            quality={80}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h1 className="mb-6 leading-tight tracking-tight text-white text-5xl font-extrabold md:text-6xl lg:text-7xl">
            Seamless Database Migration with Agentic G‑Migrate
          </h1>
          <p className="mx-auto max-w-3xl leading-relaxed text-white text-xl md:text-2xl">
            Effortlessly migrate from Oracle to Snowflake with intelligent schema analysis,
            secure connections, and detailed reports.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label="Get started with Agentic G-Migrate"
              className="transform rounded-full bg-gradient-to-r from-teal-500 to-blue-600 px-12 py-5 text-xl font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-teal-600 hover:to-blue-700 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-teal-300"
            >
              Get Started
            </button>
            <button
              type="button"
              aria-label="Learn more about Agentic G-Migrate features"
              onClick={() =>
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="rounded-full border-2 border-white px-12 py-5 text-xl font-semibold text-white transition-all duration-300 hover:bg-white/20 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-white"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" role="dialog" aria-labelledby="modal-title">
          <div className="relative w-full max-w-lg rounded-xl bg-white p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 id="modal-title" className="mb-6 text-2xl font-bold text-blue-900">
              Configure Your Migration
            </h2>
            <div className="space-y-6">
              <div className="flex justify-center">
                <Image
                  src="/images/modal_img2.webp"
                  alt="Migration process diagram"
                  width={200}
                  height={150}
                  className="rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="source-selector" className="block text-sm font-medium text-blue-800">
                  Source Database
                </label>
                <select
                  id="source-selector"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="mt-1 w-full rounded-md border border-blue-300 p-2 focus:border-teal-500 focus:ring focus:ring-teal-200"
                >
                  <option value="oracle">Oracle</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="target-selector" className="block text-sm font-medium text-blue-800">
                  Target Database
                </label>
                <select
                  id="target-selector"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="mt-1 w-full rounded-md border border-blue-300 p-2 focus:border-teal-500 focus:ring focus:ring-teal-200"
                >
                  <option value="snowflake">Snowflake</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md bg-gradient-to-r from-teal-500 to-blue-600 px-6 py-2  hover:from-teal-600 hover:to-blue-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleApply}
                  className="rounded-md bg-gray-200 px-6 py-2 text-blue-800 hover:bg-gray-300"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <section id="features" className="animate-section bg-white py-20" aria-label="Features">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-blue-900 md:text-4xl">
            Why Choose Agentic G‑Migrate?
          </h2>

          <div className="space-y-16">
            {/* Feature 1 */}
            <div className="flex flex-col items-center justify-between md:flex-row">
              <div className="mb-6 md:mb-0 md:w-1/2">
                <div className="inline-block rounded-full bg-blue-100 p-4">
                  <svg className="h-10 w-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-blue-900">Secure Connections</h3>
                <p className="mt-2 max-w-md leading-relaxed text-blue-800">
                  Connect to Oracle and Snowflake with robust, secure credential management, ensuring your data remains protected throughout the migration process.
                </p>
              </div>
              <div className="md:w-1/2">
                <Image
                  src="/images/secure_conn.webp"
                  alt="Secure connections illustration"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center justify-between md:flex-row-reverse">
              <div className="mb-6 md:mb-0 md:w-1/2">
                <div className="inline-block rounded-full bg-teal-100 p-4">
                  <svg className="h-10 w-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2M9 19" />
                  </svg>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-blue-900">Smart Analysis</h3>
                <p className="mt-2 max-w-md leading-relaxed text-blue-800">
                  Analyze schema compatibility to identify potential issues, ensuring a smooth and error-free migration process.
                </p>
              </div>
              <div className="md:w-1/2">
                <Image
                  src="/images/CC.png"
                  alt="Smart analysis illustration"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center justify-between md:flex-row">
              <div className="mb-6 md:mb-0 md:w-1/2">
                <div className="inline-block rounded-full bg-blue-100 p-4">
                  <svg className="h-10 w-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-blue-900">Fast Migration</h3>
                <p className="mt-2 max-w-md leading-relaxed text-blue-800">
                  Migrate data efficiently with detailed reports and logs, providing full transparency and control over the migration process.
                </p>
              </div>
              <div className="md:w-1/2">
                <Image
                  src="/images/CLOUD_SERVICES_img.jpg"
                  alt="Fast migration illustration"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col items-center justify-between md:flex-row-reverse">
              <div className="mb-6 md:mb-0 md:w-1/2">
                <div className="inline-block rounded-full bg-teal-100 p-4">
                  <svg className="h-10 w-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-blue-900">Reliable Results</h3>
                <p className="mt-2 max-w-md leading-relaxed text-blue-800">
                  Trust in accurate migrations backed by comprehensive validation, ensuring your data is migrated correctly every time.
                </p>
              </div>
              <div className="md:w-1/2">
                <Image
                  src="https://www.cloverdx.com/hubfs/data-migration.svg"
                  alt="Reliable results illustration"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="animate-section bg-blue-50 py-20" aria-label="How it works">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-blue-900 md:text-4xl">
            How It Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Step 1: Connect */}
            <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center border border-blue-100">
              <div className="mb-4 inline-block rounded-full bg-blue-100 p-4">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-blue-900">1. Connect</h3>
              <p className="text-blue-800 leading-relaxed">
                Securely connect your Oracle and Snowflake databases with ease, using industry-standard encryption protocols.
              </p>
            </div>

            {/* Step 2: Analyze */}
            <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center border border-teal-100">
              <div className="mb-4 inline-block rounded-full bg-teal-100 p-4">
                <svg className="h-8 w-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2M9 19" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-blue-900">2. Analyze</h3>
              <p className="text-blue-800 leading-relaxed">
                Evaluate schema compatibility to identify potential issues, ensuring a seamless migration process.
              </p>
            </div>

            {/* Step 3: Migrate */}
            <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center border border-blue-100">
              <div className="mb-4 inline-block rounded-full bg-blue-100 p-4">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-blue-900">3. Migrate</h3>
              <p className="text-blue-800 leading-relaxed">
                Execute migrations with detailed reports for full transparency, ensuring you stay informed every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="animate-section bg-gradient-to-r from-blue-600 to-teal-600 py-20 text-white"
        aria-label="Call to action"
      >
        <div className="container mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Ready to Simplify Your Database Migration?
          </h2>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed">
            Join countless businesses in migrating to Snowflake with ease. Start now and experience
            a faster, smarter migration process.
          </p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label="Start your migration with Agentic G-Migrate"
            className="mt-10 inline-block transform rounded-full bg-white px-12 py-5 text-xl font-semibold text-blue-600 shadow-xl transition-all duration-300 hover:scale-105 hover:bg-teal-100 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-teal-300"
          >
            Start Migrating Now
          </button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-blue-900 py-12 text-white" aria-label="Footer">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Agentic G‑Migrate</h3>
              <p className="text-sm leading-relaxed">
                Streamlining database migrations with cutting‑edge technology and unparalleled
                reliability.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/migrate" className="transition-colors hover:text-teal-300 hover:underline">
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="transition-colors hover:text-teal-300 hover:underline">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="transition-colors hover:text-teal-300 hover:underline">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/docs" className="transition-colors hover:text-teal-300 hover:underline">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="transition-colors hover:text-teal-300 hover:underline">
                    Support
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="transition-colors hover:text-teal-300 hover:underline">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:support@gmigrate.com"
                    className="transition-colors hover:text-teal-300 hover:underline"
                  >
                    support@gmigrate.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+1234567890"
                    className="transition-colors hover:text-teal-300 hover:underline"
                  >
                    +1 (234) 567‑890
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-teal-300 hover:underline">
                    Contact Form
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-blue-700 pt-6 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Agentic G‑Migrate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}