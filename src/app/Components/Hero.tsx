"use client";

import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  BookOpen,
  Award,
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const slides = [
    {
      image: "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg",
      title: "Explore Top Universities Worldwide",
      subtitle: "Your Study Abroad Journey Starts Here",
    },
    {
      image: "https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg",
      title: "Admissions, Exams & Visa Guidance",
      subtitle: "Trusted Study Abroad Consultancy",
    },
    {
      image: "https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg",
      title: "Turn Your Dream University Into Reality",
      subtitle: "50+ Countries • 800+ Universities",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const stats = [
    { icon: <GraduationCap />, number: "800+", label: "Universities" },
    { icon: <BookOpen />, number: "50+", label: "Countries" },
    { icon: <Award />, number: "98%", label: "Visa Success" },
    { icon: <Users />, number: "15K+", label: "Students Helped" },
  ];

  return (
    <section className="relative h-[calc(100vh-104px)] w-full overflow-hidden">

      {/* BACKGROUND SLIDES */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? "scale(1.1)" : "scale(1)",
              transition: "transform 5s ease-out",
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}

      {/* ARROWS */}
      <button
        onClick={() =>
          setCurrentSlide(
            (prev) => (prev - 1 + slides.length) % slides.length
          )
        }
        className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 bg-white/20 text-white p-3 rounded-full hover:bg-white/30"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={() =>
          setCurrentSlide((prev) => (prev + 1) % slides.length)
        }
        className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 bg-white/20 text-white p-3 rounded-full hover:bg-white/30"
      >
        <ChevronRight />
      </button>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-4">
          {slides[currentSlide].title}
        </h1>
        <p className="text-lg md:text-2xl text-white/90 mb-10">
          {slides[currentSlide].subtitle}
        </p>

        {/* STATS */}
        <div className="grid grid-cols-2 md:flex gap-4 mb-10">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl text-white"
            >
              <div className="bg-blue-600 p-2 rounded-full">
                {stat.icon}
              </div>
              <div className="text-left">
                <div className="text-xl font-bold">{stat.number}</div>
                <div className="text-xs uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEARCH */}
        <div className="w-full max-w-3xl">
          <div className="bg-white rounded-xl shadow-xl p-2 flex flex-col sm:flex-row gap-2">
            <div className="flex items-center gap-3 px-4 flex-1">
              <Search className="text-gray-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Colleges, Courses, Exams..."
                className="w-full py-3 focus:outline-none text-gray-700"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg">
              Search
            </button>
          </div>
        </div>

        {/* DOTS */}
        <div className="flex gap-3 mt-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === currentSlide
                  ? "w-10 bg-blue-500"
                  : "w-4 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
