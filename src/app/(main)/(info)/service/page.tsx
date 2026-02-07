"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import {
  GraduationCap,
  FileText,
  Home,
  DollarSign,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import FAQ from "@/app/Components/FAQ";

/* ---------------- COUNTER ---------------- */
const AnimatedCounter = ({
  end,
  suffix = "",
  prefix = "",
  duration = 2000
}: {
  end: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const numericEnd = Number(end.replace(/\D/g, ""));

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();

    const animate = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      setCount(Math.floor(progress * numericEnd));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, numericEnd, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-black text-blue-800 mb-2">
        {prefix}
        {count.toLocaleString()}
      </div>
      <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">
        {suffix}
      </div>
    </div>
  );
};

/* ---------------- SERVICES PAGE ---------------- */
const ServicesPage = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-8">
          🎓 ADMISSIONS & CAMPUS GUIDANCE
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 mb-6">
          Your Gateway to
          <span className="block text-blue-800">Global Admissions</span>
        </h1>

        <p className="max-w-3xl mx-auto text-xl text-slate-600 mb-12">
          We help students secure admission in top universities worldwide with
          expert campus selection, documentation, and visa support.
        </p>

        <div className="flex justify-center gap-6 text-sm font-semibold text-slate-600">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            Trusted Experts
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-800 rounded-full"></span>
            500+ Campuses
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            Multiple Countries
          </span>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-black text-center text-slate-900 mb-16">
          Our Admission Services
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {/* Admission */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-800 hover:shadow-xl transition">
            <div className="w-16 h-16 bg-blue-800 rounded-2xl flex items-center justify-center mb-6">
              <GraduationCap className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">University Admission Support</h3>
            <p className="text-slate-600 mb-6">
              Complete guidance for selecting universities and securing confirmed
              admission offers.
            </p>
            <span className="text-blue-800 font-semibold flex items-center gap-2">
              Learn More <ArrowUpRight size={16} />
            </span>
          </div>

          {/* Campus */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-800 hover:shadow-xl transition">
            <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center mb-6">
              <Home className="text-slate-900" />
            </div>
            <h3 className="text-xl font-bold mb-3">Campus Selection Guidance</h3>
            <p className="text-slate-600 mb-6">
              Personalized campus shortlisting based on facilities, location,
              budget, and lifestyle.
            </p>
            <span className="text-blue-800 font-semibold flex items-center gap-2">
              View Campuses <ArrowUpRight size={16} />
            </span>
          </div>

          {/* Visa */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-800 hover:shadow-xl transition">
            <div className="w-16 h-16 bg-blue-800 rounded-2xl flex items-center justify-center mb-6">
              <FileText className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Documentation & Visa</h3>
            <p className="text-slate-600 mb-6">
              Expert handling of SOPs, financial documents, and visa filing.
            </p>
            <span className="text-blue-800 font-semibold flex items-center gap-2">
              Start Process <ArrowUpRight size={16} />
            </span>
          </div>

        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-10">
          <AnimatedCounter end="10000" suffix="Students Guided" />
          <AnimatedCounter end="500" suffix="Partner Campuses" />
          <AnimatedCounter end="25" suffix="Countries" />
          <AnimatedCounter end="98" suffix="% Visa Success" />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="text-center py-20">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-blue-800 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-blue-900"
        >
          Apply for Admission
          <ArrowRight size={20} />
        </Link>
        <p className="text-slate-500 text-sm mt-4">
          Free consultation • Trusted guidance
        </p>
      </section>

      <FAQ />
    </div>
  );
};

export default ServicesPage;
