"use client";
import React from "react";
import {
  MessageSquare,
  FileText,
  Briefcase,
  Plane,
  Home,
} from "lucide-react";

const JourneyStep = ({
  icon: Icon,
  title,
  description,
  active = false,
}: {
  icon: any;
  title: string;
  description: string;
  active?: boolean;
}) => (
  <div className="flex flex-col items-center text-center flex-1 z-10">
    <div
      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-md transition-transform hover:scale-110
      ${
        active
          ? "bg-blue-600 text-white"
          : "bg-white text-slate-700 border"
      }`}
    >
      <Icon size={20} />
    </div>

    <h3 className="font-semibold text-slate-900 text-base sm:text-lg mb-2">
      {title}
    </h3>
    <p className="text-slate-500 text-xs sm:text-sm leading-snug max-w-[150px]">
      {description}
    </p>
  </div>
);

export default function AdmissionJourney() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Career Counseling",
      description: "Profile evaluation & course guidance",
      active: true,
    },
    {
      icon: FileText,
      title: "Application Process",
      description: "University shortlisting & applications",
    },
    {
      icon: Briefcase,
      title: "Visa Assistance",
      description: "Documents & interview preparation",
    },
    {
      icon: Plane,
      title: "Pre-Departure",
      description: "Travel & campus briefing",
    },
    {
      icon: Home,
      title: "Campus Settlement",
      description: "Accommodation & local support",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50 py-16 sm:py-20 lg:py-24">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-32 right-20 h-72 w-72 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute bottom-24 left-20 h-96 w-96 rounded-full bg-yellow-200/30 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          🧭 Admission Process
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">
          From{" "}
          <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Admission to Campus
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed px-4">
          At <strong className="text-blue-700">Admission Campus</strong>, we
          follow a structured, step-by-step process to ensure students move
          confidently from application to successful campus life.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 mb-12">
          {[
            ["98%", "Process Completion"],
            ["3–6 Months", "Average Timeline"],
            ["500+", "Partner Universities"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-700">
                {value}
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wide text-slate-500">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector */}
          <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-[2px] bg-slate-200" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, idx) => (
              <JourneyStep key={idx} {...step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
