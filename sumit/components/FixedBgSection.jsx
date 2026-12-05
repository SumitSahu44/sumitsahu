"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const highlights = [
  {
    tag: "01 · Education",
    title: "B.Tech in CSE",
    detail: "Computer Science & Engineering background with strong fundamentals in scalable systems.",
  },
  {
    tag: "02 · Full-Stack",
    title: "MERN Stack",
    detail: "End-to-end web apps with React, Next.js, Node.js, Express, and MongoDB.",
  },
  {
    tag: "03 · Intelligence",
    title: "AI Automation",
    detail: "Custom AI workflows, smart agents, and automated pipelines that save manual effort.",
  },
  {
    tag: "04 · Reach",
    title: "Global Clients",
    detail: "Partnering with Indian & international businesses across diverse industries.",
  },
];

const industries = [
  "Healthcare",
  "Education & Consulting",
  "E-Commerce & D2C",
  "IT & Agencies",
  "International Trade",
  "Events & Lifestyle",
];

const FixedBgSection = () => {
  const containerRef = useRef(null);

  // Scroll tracking for the parallax effect on text
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Restrict the parallax translation range to keep content centered and prevent top collisions
  const textY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [0, 1, 1, 0]);

  return (
    <div className="relative">
      {/* 1. THE FIXED BACKGROUND LAYER */}
      <section
        id="about"
        ref={containerRef}
        className="relative min-h-[100svh] w-full overflow-hidden"
      >
        {/* Fixed backdrop so foreground content glides over it */}
        <div
          className="fixed inset-0 z-[-1] h-full w-full bg-cover bg-center bg-no-repeat grayscale-[20%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1565687981296-535f09db714e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNvZGVyJTIwcHVzaW5nJTIwYm91bmRhcmllfGVufDB8fDB8fHww')`,
            backgroundAttachment: "fixed",
          }}
        >
          {/* Dark gradient overlay for crisp text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-black/65 to-[#050505]/90" />
        </div>

        {/* 2. THE FLOATING TEXT CONTENT */}
        <motion.div
          style={{ y: textY, opacity }}
          className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pt-24 pb-20 text-center sm:px-8 md:px-12"
        >
          <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tighter text-white sm:text-7xl md:text-[7.5rem]">
            <span className="block -translate-x-[0.18em]">About</span>{" "}
            <span className="block stroke-white stroke-[1px] text-transparent">Sumit</span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-gray-200 sm:text-base md:text-lg">
            I’m <span className="font-semibold text-white">Sumit Sahu</span>, a Computer Science graduate building
            full-stack <span className="text-[#ff8c00]">MERN applications</span> and{" "}
            <span className="text-[#ff8c00]">AI automation</span> systems. I work with both{" "}
            <span className="font-medium text-white">Indian &amp; international clients</span>, delivering tailored
            digital products across multiple industries.
          </p>

          <div className="mt-8 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/12 bg-black/55 p-4 backdrop-blur-md transition-colors hover:border-[#ff8c00]/45 sm:p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff8c00]">
                  {item.tag}
                </span>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              Industries:
            </span>
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80 backdrop-blur-sm"
              >
                {industry}
              </span>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default FixedBgSection;
