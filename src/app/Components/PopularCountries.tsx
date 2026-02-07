"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  ArrowRight,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const CountryCard = ({ country }: { country: any }) => (
  <Link href={`/countries/${country.slug}`} className="group block h-full">
    <div className="relative bg-white rounded-[2rem] border-2 border-blue-200
      shadow-sm hover:shadow-xl hover:border-[#F4B400]
      transition-all duration-500 flex flex-col h-full overflow-hidden hover:-translate-y-2">

      {/* Decorative Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#F4B400]/10 rounded-bl-full -mr-16 -mt-16 group-hover:opacity-30 transition" />

      {/* Header */}
      <div className="p-6 pb-0 relative">
        <div className="flex items-start justify-between">

          {/* Flag */}
          <div className="relative">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl
              shadow-lg border border-slate-100 group-hover:scale-110 transition z-10">
              {country.flag}
            </div>
          </div>

          {/* Compass */}
          <div className="bg-blue-50 p-2 rounded-xl text-blue-600
            group-hover:bg-[#F4B400] group-hover:text-slate-900 transition">
            <Compass size={20} />
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-2xl font-black text-slate-900">
            {country.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Study Destination
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
          {country.description}
        </p>

        {/* Status */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
            <Globe size={14} className="text-blue-600" />
            <span className="text-[10px] font-black text-blue-700 uppercase">
              {country.is_active ? "Available" : "Unavailable"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase">
              Country Info
            </span>
            <p className="text-sm font-bold text-slate-900">
              Explore Opportunities
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-blue-600 text-white
            flex items-center justify-center group-hover:bg-[#F4B400]
            group-hover:text-slate-900 transition shadow-lg">
            <ArrowRight size={18} />
          </div>
        </div>
      </div>
    </div>
  </Link>
);

const PopularCountries = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(1);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCardsPerPage(3);
      else if (window.innerWidth >= 768) setCardsPerPage(2);
      else setCardsPerPage(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const fetchCountries = async () => {
    const res = await fetch("/api/countries");
    const data = await res.json();
    return data?.data?.slice(0, 6) || [];
  };

  const { data: countries = [], isLoading } = useQuery({
    queryKey: ["popular-countries"],
    queryFn: fetchCountries,
  });

  const maxIndex = Math.max(0, countries.length - cardsPerPage);

  return (
    <section className="relative max-w-7xl mx-auto px-4 py-20 bg-white">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-5">
          CHOOSE YOUR <br />
          <span className="text-blue-600">DESTINATION</span>
        </h2>
        <p className="text-slate-500 font-semibold max-w-xl mx-auto">
          Discover top study destinations with expert admission guidance.
        </p>
      </div>

      {/* Slider */}
      <div className="relative">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-[420px] bg-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 gap-6"
                style={{
                  transform: `translateX(-${currentIndex * (100 / cardsPerPage)}%)`,
                }}
              >
                {countries.map((country: any, i: number) => (
                  <div
                    key={i}
                    style={{ width: `${100 / cardsPerPage}%` }}
                    className="flex-shrink-0"
                  >
                    <CountryCard country={country} />
                  </div>
                ))}
              </div>
            </div>

            {/* Nav */}
            <button
              onClick={() =>
                setCurrentIndex(currentIndex <= 0 ? maxIndex : currentIndex - 1)
              }
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4
                bg-white border border-blue-200 rounded-full p-3
                hover:border-[#F4B400] hover:bg-blue-50 transition shadow"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={() =>
                setCurrentIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1)
              }
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4
                bg-white border border-blue-200 rounded-full p-3
                hover:border-[#F4B400] hover:bg-blue-50 transition shadow"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default PopularCountries;
