"use client";
import React from "react";
import {
  BookOpen,
  Target,
  BrainCircuit,
  Globe,
  ArrowRight,
} from "lucide-react";

export default function StudyPrograms() {
  const programs = [
    {
      icon: Globe,
      title: "Foundation & Pathway Programs",
      description:
        "Foundation and pathway programs designed to help students meet international university admission requirements.",
      features: [
        "University Pathway",
        "Foundation Year",
        "English Preparation",
        "Academic Readiness",
      ],
    },
    {
      icon: Target,
      title: "Undergraduate & Postgraduate Admissions",
      description:
        "Complete admission support for Bachelor’s and Master’s degree programs at top global universities.",
      features: [
        "Bachelor’s Admissions",
        "Master’s Admissions",
        "Credit Transfer",
        "Partner Universities",
      ],
    },
    {
      icon: BrainCircuit,
      title: "Professional & Skill Programs",
      description:
        "Career-oriented international programs that enhance professional skills and global employability.",
      features: [
        "Professional Diplomas",
        "Skill-Based Courses",
        "Short-Term Programs",
        "Career Development",
      ],
    },
    {
      icon: BookOpen,
      title: "Research & PhD Admissions",
      description:
        "Guidance for research-focused students applying for PhD and academic research programs abroad.",
      features: [
        "PhD Admissions",
        "Research Guidance",
        "Supervisor Matching",
        "Academic Pathways",
      ],
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            🎓 Admissions & Study Abroad
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter mb-5">
            GLOBAL <span className="text-blue-600">ADMISSIONS</span>
          </h2>

          <p className="text-slate-500 font-semibold max-w-3xl mx-auto">
            Expert guidance for international admissions — from foundation
            programs to PhD enrollment across top global universities.
          </p>
        </div>

        {/* Programs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative bg-blue-50 border-2 border-blue-200 rounded-2xl p-6
              hover:border-[#F4B400] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Decorative Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#F4B400] opacity-10 rounded-bl-full -mr-12 -mt-12 group-hover:opacity-20 transition" />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4
                bg-blue-600 text-white group-hover:bg-[#F4B400] group-hover:text-slate-900 group-hover:scale-110 transition-all"
              >
                <program.icon size={26} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-black text-slate-900 mb-3 relative">
                {program.title}
                <span className="absolute left-0 -bottom-1 w-10 h-1 bg-[#F4B400] rounded-full opacity-0 group-hover:opacity-100 transition" />
              </h3>

              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {program.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {program.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        i % 2 === 0 ? "bg-blue-600" : "bg-[#F4B400]"
                      }`}
                    />
                    <span className="text-xs font-semibold text-slate-700">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-black
            bg-blue-600 text-white 
            hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
          >
            <span>Apply for Admission Now</span>
            <ArrowRight size={20} />
          </div>
        </div>

      </div>
    </section>
  );
}
