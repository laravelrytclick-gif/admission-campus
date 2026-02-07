"use client";

import React from "react";
import Link from "next/link";
import { useFormModal } from "@/context/FormModalContext";

const CtaSection: React.FC = () => {
  const { openModal } = useFormModal();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-950"
    >
      {/* Subtle academic grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30" />

      {/* Glow accents */}
      <div className="absolute top-24 left-24 w-56 h-56 bg-blue-600 rounded-full blur-[120px] opacity-20" />
      <div className="absolute bottom-24 right-24 w-72 h-72 bg-indigo-500 rounded-full blur-[140px] opacity-15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 text-blue-300 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6">
          🎓 Admissions Open
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
          Your Journey to a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            Top Global University
          </span>{" "}
          Starts Here
        </h2>

        {/* Sub text */}
        <p className="mx-auto max-w-3xl text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 px-4">
          Get expert guidance on <strong className="text-blue-300">university selection</strong>,{" "}
          <strong className="text-blue-300">admissions</strong>, and{" "}
          <strong className="text-blue-300">campus life</strong>.  
          Trusted by <strong className="text-white">15,000+ students</strong> across 50+ countries.
        </p>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-blue-400 mb-2">1:1</div>
            <div className="text-white font-semibold mb-1">Personal Counselling</div>
            <div className="text-slate-400 text-sm">
              Tailored guidance for your profile
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-blue-400 mb-2">500+</div>
            <div className="text-white font-semibold mb-1">Global Universities</div>
            <div className="text-slate-400 text-sm">
              Top-ranked & accredited institutions
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
            <div className="text-white font-semibold mb-1">Admission Success</div>
            <div className="text-slate-400 text-sm">
              Proven admission strategies
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={openModal}
            className="group flex items-center gap-3 rounded-full
            bg-gradient-to-r from-blue-600 to-indigo-600
            px-8 sm:px-10 py-4
            text-base sm:text-lg font-semibold text-white
            shadow-xl shadow-blue-900/40
            transition-all duration-300
            hover:scale-105 hover:from-blue-500 hover:to-indigo-500"
          >
            Book Free Counselling
            <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
          </button>

          <Link
            href="/colleges"
            className="rounded-full border border-white/30
            px-8 sm:px-10 py-4
            text-base sm:text-lg font-semibold text-white
            backdrop-blur
            transition-all duration-300
            hover:bg-white/10 hover:scale-105"
          >
            View Universities
          </Link>
        </div>

        {/* Trust line */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-slate-400 text-sm">
          <span>✔ Free Consultation</span>
          <span>✔ No Hidden Charges</span>
          <span>✔ 100% Confidential</span>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
