"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    name: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const items = Array.from(scrollerRef.current.children);
      items.forEach((item) => {
        scrollerRef.current?.appendChild(item.cloneNode(true));
      });
      setDirection();
      setSpeed();
      setStart(true);
    }
  }

  const setDirection = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );
  };

  const setSpeed = () => {
    if (!containerRef.current) return;
    const duration =
      speed === "fast" ? "18s" : speed === "normal" ? "36s" : "70s";
    containerRef.current.style.setProperty("--animation-duration", duration);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 py-6",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.name}
              className="group relative w-[170px] shrink-0 rounded-2xl
              bg-gradient-to-br from-white to-slate-50
              border border-slate-200
              px-6 py-7
              flex items-center justify-center
              shadow-md
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              hover:border-blue-300"
            >
              <div className="flex flex-col items-center gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center
                  bg-blue-50
                  group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-700
                  transition-all duration-300"
                >
                  <Icon
                    className="w-9 h-9 text-blue-700
                    group-hover:text-white
                    transition-colors duration-300"
                  />
                </div>

                <span className="text-sm font-bold text-slate-900 text-center leading-snug">
                  {item.name}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
