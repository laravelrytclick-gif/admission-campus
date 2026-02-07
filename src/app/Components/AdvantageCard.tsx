"use client";
import React from "react";
import {
  GraduationCap,
  ShieldCheck,
  Landmark,
  ArrowRight,
} from "lucide-react";

interface AdvantageCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  glow: string;
}

const AdvantageCard = ({
  icon,
  title,
  description,
  gradient,
  glow,
}: AdvantageCardProps) => (
  <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 sm:p-9 shadow-sm transition hover:shadow-lg">
    {/* Soft Glow */}
    <div
      className={`absolute -top-12 -right-12 h-40 w-40 rounded-full blur-3xl opacity-30 ${glow}`}
    />

    {/* Icon */}
    <div
      className={`relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-md`}
    >
      {icon}
    </div>

    <h3 className="relative z-10 text-xl font-semibold text-slate-900 mb-3">
      {title}
    </h3>

    <p className="relative z-10 text-sm leading-relaxed text-slate-600">
      {description}
    </p>
  </div>
);

export default function AdmissionCampusAdvantage() {
  const advantages = [
    {
      title: "Dedicated Admission Guidance",
      description:
        "Our experienced counselors guide students and parents through course selection, eligibility checks, and university applications with complete clarity.",
      icon: <GraduationCap size={26} />,
      gradient: "from-blue-600 to-blue-800",
      glow: "bg-blue-300",
    },
    {
      title: "Visa & Documentation Support",
      description:
        "Get structured assistance for documentation, interview preparation, and visa filing to ensure a smooth transition.",
      icon: <ShieldCheck size={26} />,
      gradient: "from-yellow-400 to-yellow-600",
      glow: "bg-yellow-300",
    },
    {
      title: "Top University Partnerships",
      description:
        "Collaborations with reputed and accredited universities help you access quality education and internationally recognized degrees.",
      icon: <Landmark size={26} />,
      gradient: "from-red-500 to-red-600",
      glow: "bg-red-300",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white py-16 sm:py-20 lg:py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 h-80 w-80 rounded-full bg-blue-200/40 blur-[140px]" />
        <div className="absolute bottom-24 right-10 h-96 w-96 rounded-full bg-yellow-200/30 blur-[160px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 mb-6">
            🎓 Why Choose Admission Campus
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
            The{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Admission Campus Advantage
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-4xl text-lg sm:text-xl leading-relaxed text-slate-600">
            Trusted by students and parents across the world, we provide
            <strong className="text-blue-700"> transparent, expert, and reliable</strong>{" "}
            support from application to arrival.
          </p>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {[
              ["15,000+", "Students Assisted"],
              ["500+", "Partner Universities"],
              ["10+", "Years of Experience"],
              ["24/7", "Support Available"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >
                <div className="text-3xl font-bold text-blue-700">
                  {value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-9 py-4 font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Start Your Admission Journey
              <ArrowRight />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800"
            >
              📄 Download Admission Guide
            </a>
          </div>
        </div>

        {/* Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, i) => (
            <AdvantageCard key={i} {...adv} />
          ))}
        </div>
      </div>
    </section>
  );
}
