"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    label: "Education",
    value: "B.Tech in CSE",
    note: "Computer Science & Engineering graduate focused on clean architecture and scalable systems.",
  },
  {
    label: "Engineering",
    value: "MERN Stack",
    note: "Production web apps, APIs, and custom platforms built with MongoDB, Express, React, Next.js, and Node.js.",
  },
  {
    label: "Automation",
    value: "AI Automation",
    note: "Custom AI-powered workflows, intelligent agents, and process automation tailored to business operations.",
  },
  {
    label: "Experience",
    value: "India & Global",
    note: "Delivered solutions for Indian and international clients across healthcare, education, D2C, trade, and IT.",
  },
];

const industries = [
  "Healthcare & Clinics",
  "International Education",
  "E-Commerce & Shopify D2C",
  "IT Services & Agencies",
  "Global Trade",
  "Events & Lifestyle",
];

export default function AboutPage() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#080808] px-6 pt-32 pb-20 text-white md:px-12 md:pt-40">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff8c00] opacity-[0.04] blur-[140px]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101010] px-3.5 py-1.5">
            <span className="size-1.5 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
              Sumit Sahu · B.Tech in Computer Science
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] font-black uppercase leading-[0.94] tracking-tighter">
            Engineering web apps &amp;{" "}
            <span className="text-[#ff8c00]">AI automation.</span>
          </h1>

          <p className="max-w-3xl text-base font-light leading-relaxed text-white/75 md:text-lg">
            I’m <span className="font-semibold text-white">Sumit Sahu</span>, a B.Tech Computer Science graduate
            building full-stack <span className="text-white">MERN applications</span>, custom{" "}
            <span className="text-white">Shopify storefronts</span>, and{" "}
            <span className="text-white">AI automation</span> systems. I work closely with both{" "}
            <span className="text-[#ff8c00]">Indian and international clients</span>, helping businesses across
            many different industries launch fast, reliable digital products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-[#101010] p-5 transition-colors hover:border-[#ff8c00]/40"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff8c00]">
                {item.label}
              </span>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-white">{item.value}</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/65">{item.note}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
              Industries served:
            </span>
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-white/15 bg-[#101010] px-3 py-1 font-mono text-[11px] text-white/75"
              >
                {industry}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#ff8c00] px-6 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-orange-300"
            >
              View Projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-xs font-mono uppercase tracking-wider text-white transition-colors hover:border-[#ff8c00] hover:text-[#ff8c00]"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
