"use client";
import React from "react";
import {
  GraduationCap,
  TrendingUp,
  Users,
  Award,
} from "lucide-react";

export default function EducationStats() {
  const stats = [
    {
      icon: GraduationCap,
      value: "10,000+",
      label: "Students Admitted",
      description: "Successfully placed in international universities",
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Admission Success Rate",
      description: "High approval rate for admissions & visas",
    },
    {
      icon: Users,
      value: "50+",
      label: "Global University Partners",
      description: "Top-ranked institutions worldwide",
    },
    {
      icon: Award,
      value: "$5M+",
      label: "Scholarships Secured",
      description: "Financial aid awarded to our students",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            📊 Our Impact
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-5">
            NUMBERS THAT <span className="text-blue-600">BUILD TRUST</span>
          </h2>

          <p className="text-slate-500 font-semibold text-lg max-w-3xl mx-auto">
            Our admission results reflect our commitment to guiding students
            toward global education success.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border-2 border-blue-100
              hover:border-[#F4B400] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6
                bg-blue-600 text-white group-hover:bg-[#F4B400] group-hover:text-slate-900 transition-all"
              >
                <stat.icon size={30} />
              </div>

              {/* Value */}
              <div className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-lg font-bold text-blue-600 group-hover:text-[#F4B400] transition-colors mb-2">
                {stat.label}
              </div>

              {/* Description */}
              <div className="text-slate-500 text-sm leading-relaxed">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
