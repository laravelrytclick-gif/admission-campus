"use client"
import React from 'react'
import Image from 'next/image'
import {
  Check,
  Calendar,
  Award,
  Users,
  GraduationCap,
  Globe
} from 'lucide-react'
import { useFormModal } from '@/context/FormModalContext'

export default function AboutPage() {
  const { openModal } = useFormModal()

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center bg-white">
        <div>
          <span className="text-sm font-semibold tracking-widest text-blue-700 uppercase">
            Admissions & Campus Support
          </span>

          <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight">
            Your Trusted Partner for<br />
            <span className="text-blue-600">University Admissions & Campus Life</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            We specialize in end-to-end university admissions, campus selection,
            and post-admission support — helping students choose the right
            institution, the right campus, and the right future.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-8 max-w-xl">
            <div>
              <p className="text-3xl font-bold">25+</p>
              <p className="text-sm text-slate-500">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-slate-500">Partner Campuses</p>
            </div>
            <div>
              <p className="text-3xl font-bold">20+</p>
              <p className="text-sm text-slate-500">Countries</p>
            </div>
          </div>

          <div className="mt-12">
            <button
              onClick={openModal}
              className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
            >
              Start Admission Process
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden border border-slate-200">
            <img
              src="/student-with-lightbulb-digital-art-style-education-day.jpg"
              alt="University campus and students"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-6 bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow">
            <p className="text-lg font-bold">98% Success Rate</p>
            <p className="text-xs text-slate-500">Admissions & Visas</p>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-y border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-8 bg-white">
        {[
          { label: "Universities", value: "500+" },
          { label: "Campuses", value: "1,200+" },
          { label: "Visa Success", value: "98%" },
          { label: "Students Placed", value: "10,000+" }
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <h3 className="text-3xl font-bold text-blue-600">{stat.value}</h3>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* ================= ADMISSION STORY ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Simplifying <span className="text-blue-600">Admissions & Campus Selection</span>
            </h2>

            <p className="text-lg text-slate-600 mb-6">
              Choosing the right university is not just about rankings — it’s
              about campus culture, academic strength, location, and long-term
              career outcomes.
            </p>

            <p className="text-lg text-slate-600 mb-10">
              We guide students through admissions, campus comparison,
              accommodation planning, and post-arrival support — all under one roof.
            </p>

            <div className="space-y-4">
              {[
                "University & Campus Shortlisting",
                "Admission & Offer Letter Support",
                "Scholarship & Financial Guidance",
                "Accommodation & Campus Orientation"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Check className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8">
            <Image
              src="https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg"
              alt="Campus guidance"
              width={500}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ================= CAMPUS TIMELINE ================= */}
      <section className="max-w-7xl mx-auto px-6 py-28 bg-white rounded-3xl mb-24 border">
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-semibold tracking-wider text-blue-700 uppercase">
            Admission Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            From Application to Campus Arrival
          </h2>
          <p className="text-lg text-slate-600">
            A structured, transparent admission process designed to remove confusion
            and maximize acceptance chances.
          </p>
        </div>

        <div className="space-y-10">
          {[
            {
              year: "Step 1",
              title: "Profile Evaluation",
              desc: "Academic background, test scores, budget & career goals assessment."
            },
            {
              year: "Step 2",
              title: "University & Campus Selection",
              desc: "Shortlisting universities and campuses best aligned with student goals."
            },
            {
              year: "Step 3",
              title: "Application & Offers",
              desc: "Complete admission process, documentation & offer letter handling."
            },
            {
              year: "Step 4",
              title: "Visa & Campus Planning",
              desc: "Visa filing, accommodation, orientation & pre-departure guidance."
            }
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 border rounded-2xl p-8">
              <span className="text-sm font-semibold text-blue-600">{item.year}</span>
              <h3 className="text-xl font-bold mt-2 mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="max-w-7xl mx-auto px-6 py-28 bg-slate-50">
        <div className="max-w-3xl mx-auto mb-20 text-center">
          <span className="text-sm font-semibold tracking-wider text-blue-700 uppercase">
            Why Students Trust Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Admission Guidance Backed by Experience
          </h2>
          <p className="text-lg text-slate-600">
            Our focus is long-term student success — not just admissions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {[
            {
              title: "Transparent Admission Advice",
              desc: "No false promises — only realistic university & campus options."
            },
            {
              title: "Campus-Focused Counseling",
              desc: "We guide students beyond rankings into real campus life."
            },
            {
              title: "End-to-End Support",
              desc: "From applications to accommodation and arrival."
            },
            {
              title: "Career-Oriented Decisions",
              desc: "Admissions aligned with long-term career outcomes."
            }
          ].map((v, i) => (
            <div key={i} className="bg-white border rounded-2xl p-10">
              <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
              <p className="text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
