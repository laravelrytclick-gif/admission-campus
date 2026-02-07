"use client";

import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import {
  GraduationCap,
  BookOpen,
  Award,
  Star,
  Crown,
  Shield,
  Globe,
  Building
} from "lucide-react";

const companies = [
  { name: "Harvard University", icon: Crown },
  { name: "University of Oxford", icon: Shield },
  { name: "University of Cambridge", icon: BookOpen },
  { name: "Stanford University", icon: Star },
  { name: "MIT", icon: GraduationCap },
  { name: "Yale University", icon: Award },
  { name: "Princeton University", icon: Building },
  { name: "Columbia University", icon: Globe }
];

export function InfiniteMovingCardsDemo() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-24 left-16 w-72 h-72 bg-blue-300/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-24 right-16 w-96 h-96 bg-indigo-300/30 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            🎓 Global University Network
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Study at <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
              World-Class Universities
            </span>
          </h2>

          <p className="text-slate-600 max-w-3xl mx-auto text-base sm:text-lg">
            We help students secure admissions in top-ranked global universities
            with expert guidance and a transparent admission process.
          </p>
        </div>

        {/* Moving Cards */}
        <div className="h-[16rem] flex items-center justify-center relative overflow-hidden">
          <InfiniteMovingCards
            items={companies}
            direction="right"
            speed="fast"
          />
        </div>

        {/* Bottom Stats */}
        <div className="text-center mt-14 sm:mt-16">
          <div className="inline-flex items-center gap-8 bg-white border border-slate-100 rounded-2xl px-8 py-5 shadow-xl">

            <div>
              <div className="text-3xl font-extrabold text-blue-700">600+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide">
                Universities
              </div>
            </div>

            <div className="w-px h-14 bg-slate-200"></div>

            <div>
              <div className="text-3xl font-extrabold text-indigo-700">98%</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide">
                Visa Success
              </div>
            </div>

            <div className="w-px h-14 bg-slate-200"></div>

            <div>
              <div className="text-3xl font-extrabold text-blue-700">50+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide">
                Countries
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
