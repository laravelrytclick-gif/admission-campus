"use client";

import { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  Globe,
  Award,
  Users,
  Building
} from "lucide-react";
import { useFormModal } from "@/context/FormModalContext";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { openModal } = useFormModal();

  const categories = [
    { id: "all", name: "All", icon: HelpCircle },
    { id: "admission", name: "Admission", icon: Globe },
    { id: "campus", name: "Campus Life", icon: Building },
    { id: "process", name: "Process", icon: Clock },
    { id: "support", name: "Student Support", icon: Users },
    { id: "benefits", name: "Why Choose Us", icon: Award }
  ];

  const faqs = [
    {
      question: "How does the admission process work?",
      answer:
        "Our admission process is simple and transparent. It includes profile evaluation, course and university selection, document verification, application submission, offer letter assistance, and enrollment confirmation.",
      category: "admission"
    },
    {
      question: "What documents are required for admission?",
      answer:
        "Typically required documents include academic transcripts, passport copy, statement of purpose, recommendation letters, language proficiency scores (if applicable), and identity proof. Our team guides you step-by-step.",
      category: "admission"
    },
    {
      question: "What campus facilities are available for students?",
      answer:
        "Our partner campuses offer modern classrooms, advanced laboratories, libraries, sports complexes, student lounges, cafeterias, medical facilities, and high-security residential areas.",
      category: "campus"
    },
    {
      question: "Is hostel or accommodation provided?",
      answer:
        "Yes, on-campus and off-campus accommodation options are available. We assist students with safe hostels, shared apartments, and private housing near the campus.",
      category: "campus"
    },
    {
      question: "How long does the admission process take?",
      answer:
        "The admission timeline generally ranges from 3 to 8 weeks depending on the university, intake season, and document readiness. Early applications increase acceptance chances.",
      category: "process"
    },
    {
      question: "Do you help after admission is confirmed?",
      answer:
        "Absolutely. We provide complete post-admission support including fee payment guidance, accommodation assistance, orientation, and continuous academic support.",
      category: "support"
    },
    {
      question: "Why should students choose this admission platform?",
      answer:
        "We offer verified university partnerships, transparent admission guidance, experienced counselors, campus-focused support, and a proven success record with thousands of enrolled students.",
      category: "benefits"
    },
    {
      question: "Is counseling and admission guidance free?",
      answer:
        "Yes, our initial counseling and admission guidance services are completely free. Any premium services are clearly communicated upfront with no hidden charges.",
      category: "benefits"
    }
  ];

  const filteredFaqs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-yellow-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            Admission & Campus FAQs
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
              Questions
            </span>
          </h2>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Get clear answers about admissions, campus facilities, student life,
            and support services before you apply.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg scale-105"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-blue-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* FAQ List */}
        <div className="space-y-4 mb-16">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl bg-white border transition-all overflow-hidden ${
                openIndex === index
                  ? "border-blue-300 shadow-xl"
                  : "border-slate-200 hover:shadow-md"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-8 py-6 flex justify-between items-center text-left"
              >
                <h3 className="text-lg font-semibold text-slate-800">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    openIndex === index
                      ? "rotate-180 text-blue-600"
                      : "text-slate-400"
                  }`}
                />
              </button>

              <div
                className={`px-8 pb-6 transition-all duration-500 ${
                  openIndex === index ? "block" : "hidden"
                }`}
              >
                <p className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white text-center shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">
            Need Help With Admission?
          </h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">
            Talk to our admission experts for personalized guidance on courses,
            campus facilities, and enrollment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={openModal}
              className="px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition flex items-center gap-2 justify-center"
            >
              <Phone className="w-5 h-5" />
              Admission Enquiry
            </button>

            <button
              onClick={openModal}
              className="px-8 py-4 bg-blue-900/40 border border-white/20 rounded-xl font-bold flex items-center gap-2 justify-center"
            >
              <Mail className="w-5 h-5" />
              Contact Campus Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
