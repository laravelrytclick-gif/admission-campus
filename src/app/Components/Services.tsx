import Image from "next/image";
import {
  Settings,
  Download,
  Wallet,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

export default function ComprehensiveServices() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-yellow-50/40 to-white py-16 sm:py-20 lg:py-24"
    >
      {/* Background blur */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute bottom-20 left-10 h-96 w-96 rounded-full bg-yellow-200/40 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 mb-6">
            🎯 Complete Solution
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Comprehensive
            </span>{" "}
            Services
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600 leading-relaxed">
            From application to arrival, we manage{" "}
            <strong className="text-blue-700">every step</strong> of your
            international education journey with expert precision.
          </p>

          {/* Highlights */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {[
              "University Selection",
              "Application Support",
              "Visa Assistance",
              "Pre-Departure Support",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-slate-700 font-semibold"
              >
                <span className="text-yellow-500">✓</span>
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/service"
              className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-white font-bold shadow-lg transition hover:bg-blue-700 hover:scale-105"
            >
              View All Services
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Main card */}
          <div className="lg:row-span-2 rounded-3xl border bg-white p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Settings size={22} />
            </div>

            <h3 className="text-2xl font-semibold text-slate-900">
              AI-Powered Counseling
            </h3>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Smart AI + human experts match your profile with 10,000+ verified
              courses worldwide for the perfect academic fit.
            </p>

            <div className="relative mt-10 h-44 w-full overflow-hidden rounded-2xl">
              <Image
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
                alt="AI counseling"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Visa */}
          <div className="relative rounded-3xl bg-slate-900 p-8 text-white">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800">
              <Download size={22} className="text-yellow-400" />
            </div>

            <h3 className="text-xl font-semibold">Visa Assistance</h3>
            <p className="mt-2 text-slate-400">99% success rate</p>

            <ArrowUpRight className="absolute right-6 top-6 text-slate-600" />
          </div>

          {/* Community */}
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="https://images.pexels.com/photos/5673501/pexels-photo-5673501.jpeg"
              alt="Student community"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-6">
              <h3 className="text-xl font-semibold text-white">Community</h3>
              <p className="text-sm text-slate-200">
                Global alumni & student network
              </p>
            </div>
          </div>

          {/* Scholarships */}
          <div className="relative rounded-3xl border bg-white p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
              <Wallet size={22} />
            </div>

            <h3 className="text-xl font-semibold text-slate-900">
              Scholarships
            </h3>
            <p className="mt-2 text-slate-600">
              Financial aid & funding support
            </p>
          </div>

          {/* Test Prep */}
          <div className="relative rounded-3xl border bg-white p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Globe size={22} />
            </div>

            <h3 className="text-xl font-semibold text-slate-900">
              Test Preparation
            </h3>
            <p className="mt-2 text-slate-600">IELTS • TOEFL • GRE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
