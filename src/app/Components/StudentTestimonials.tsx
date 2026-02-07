"use client"
import React, { useCallback } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function StudentTestimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 4000 })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-gradient-to-br from-white via-blue-50/40 to-slate-100 py-16 sm:py-24 relative overflow-hidden">
      
      {/* Campus Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-200 rounded-full blur-[130px] opacity-35" />
        <div className="absolute bottom-24 left-10 w-[28rem] h-[28rem] bg-yellow-200 rounded-full blur-[120px] opacity-25" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            🏫 Campus & Admission Experience
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">
            What Students Say About <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
              Admissions & Campus Life
            </span>
          </h2>

          <div className="flex flex-wrap justify-center gap-6 text-slate-600 font-medium italic">
            <span>✔ Transparent Admission Process</span>
            <span className="hidden sm:block">•</span>
            <span>✔ World-Class Campus Facilities</span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">

              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-4"
                >
                  <div className="h-full rounded-3xl bg-white border border-slate-200 p-8 shadow-md hover:shadow-2xl transition-all hover:-translate-y-1 flex flex-col justify-between">
                    
                    <div>
                      <Quote
                        size={40}
                        className="text-blue-200 mb-4"
                        fill="currentColor"
                      />
                      <p className="text-lg text-slate-700 leading-relaxed mb-8 font-medium">
                        “The admission process was smooth and well-guided. Campus
                        facilities, academic support, and student life exceeded my
                        expectations.”
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-6 border-t">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-blue-100">
                        <Image
                          src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
                          alt="student"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <p className="font-bold text-slate-900">
                          International Student
                        </p>
                        <p className="text-xs uppercase font-bold text-blue-600">
                          Masters Program
                        </p>
                        <p className="text-xs text-slate-400">
                          Global Campus
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={scrollPrev}
              className="h-14 w-14 rounded-full border border-slate-300 bg-white flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition shadow-sm"
            >
              <ArrowLeft />
            </button>
            <button
              onClick={scrollNext}
              className="h-14 w-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition shadow-lg"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
