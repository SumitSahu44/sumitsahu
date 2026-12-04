"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const steps = [
  {
    label: "MERN stack",
    title: "From interface to API",
    description: "I build React interfaces, connect them to Node.js and Express APIs, and use MongoDB to store the data that drives each app.",
  },
  {
    label: "Shopify & Liquid",
    title: "Storefronts built to adapt",
    description: "I write custom Liquid templates and reusable theme sections so store owners can change layouts and update content in Shopify’s theme editor.",
  },
  {
    label: "GSAP & Framer Motion",
    title: "Motion with a purpose",
    description: "I use scroll effects and small interactions to show what changed, where to look, and what comes next.",
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trailGradient = useId();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference) and (min-height: 440px)", () => {
      const heading = section.querySelector("[data-journey-outline]");
      const fill = section.querySelector("[data-journey-fill]");
      const dot = section.querySelector<SVGGElement>("[data-journey-dot]");
      const trail = section.querySelector<SVGPathElement>("[data-journey-trail]");
      const chapters = gsap.utils.toArray<HTMLElement>("[data-journey-chapter]", section);
      if (!dot || !trail) return;

      gsap.set(section, { attr: { "data-animated": "" } });
      gsap.set(heading, { color: "transparent" });
      const playhead = { time: 0 };
      const clamp = gsap.utils.clamp(0, 1);
      const ease = gsap.parseEase("sine.inOut");
      const renderScene = () => {
        const progress = clamp(playhead.time / 3.3);
        const sway = Math.sin(progress * Math.PI * 5);
        const tipX = 120 - sway * (28 + 57 * progress);
        const tipY = 72 - progress * 48;
        const bendX = 120 + (120 - tipX) * 0.35;
        const shoulderY = tipY + 62;
        trail.setAttribute("d", [
          "M 117 650",
          `V ${shoulderY + 34}`,
          `C 117 ${shoulderY + 7}, ${bendX - 1} ${shoulderY + 4}, ${bendX - 1} ${shoulderY}`,
          `S ${tipX} ${tipY + 19}, ${tipX} ${tipY}`,
          `C ${tipX + 1} ${tipY + 19}, ${bendX + 1} ${shoulderY - 15}, ${bendX + 1} ${shoulderY}`,
          `S 123 ${shoulderY + 7}, 123 ${shoulderY + 34}`,
          "V 650 Z",
        ].join(" "));
        dot.setAttribute("transform", `translate(${tipX} ${tipY}) scale(${0.95 - 0.27 * progress})`);

        const chapterInterval = 0.7;
        const fadeDuration = 0.2;
        const sequenceDuration = chapters.length * chapterInterval + fadeDuration;

        chapters.forEach((chapter, index) => {
          const chapterProgress = clamp(progress * sequenceDuration - index * chapterInterval);
          const arrival = ease(clamp(chapterProgress / chapterInterval));
          const fadeIn = ease(clamp(chapterProgress / fadeDuration));
          const fadeOut = ease(clamp((chapterProgress - chapterInterval) / fadeDuration));
          const opacity = fadeIn * (1 - fadeOut);
          const side = index % 2 === 0 ? 1 : -1;
          const x = side * (1 - arrival) * 55;
          const z = -500 * (1 - arrival);

          chapter.style.visibility = opacity > 0 ? "visible" : "hidden";
          chapter.style.opacity = String(opacity);
          chapter.style.transform = `perspective(600px) translate3d(${x}%, 0, ${z}px) scale(${0.25 + 0.75 * arrival})`;
        });
      };
      renderScene();

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${section.clientHeight * 2.5}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
        },
      });

      timeline
        .fromTo(fill, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.65, ease: "none" }, 0)
        .to(playhead, { time: 3.3, duration: 3.3, ease: "none", onUpdate: renderScene }, 0);

      return () => {
        dot.removeAttribute("transform");
        trail.removeAttribute("d");
        chapters.forEach((chapter) => {
          chapter.style.removeProperty("visibility");
          chapter.style.removeProperty("opacity");
          chapter.style.removeProperty("transform");
        });
      };
    });

    return () => motion.revert();
  }, []);

  return (
    <section ref={sectionRef} id="journey" aria-labelledby="journey-heading" className="group/journey relative isolate z-10 overflow-hidden border-y border-white/10 bg-[#11100f] px-5 py-12 text-[#f5f0e7] data-[animated]:grid data-[animated]:min-h-dvh data-[animated]:content-center sm:px-8 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="journey-heading" className="relative mx-auto w-fit text-center text-[clamp(2.5rem,11vw,9rem)] leading-none font-black tracking-[-0.075em] whitespace-nowrap uppercase">
          <span data-journey-outline className="[-webkit-text-stroke:1px_#f5f0e7]">My journey</span>
          <span data-journey-fill aria-hidden="true" className="pointer-events-none absolute inset-0">My journey</span>
        </h2>

        <div className="relative mt-5 group-data-[animated]/journey:pt-24 md:mt-10 md:group-data-[animated]/journey:pt-0">
          <svg aria-hidden="true" viewBox="0 0 240 160" className="pointer-events-none absolute left-1/2 top-0 hidden w-36 -translate-x-1/2 overflow-visible group-data-[animated]/journey:block md:top-1/4 md:w-[22%]">
            <defs>
              <linearGradient id={trailGradient} x1="0" y1="20" x2="0" y2="220" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff9c3c" stopOpacity=".24" />
                <stop offset=".55" stopColor="#ff9c3c" stopOpacity=".7" />
                <stop offset="1" stopColor="#ff8c00" />
              </linearGradient>
            </defs>
            <path data-journey-trail fill={`url(#${trailGradient})`} />
            <g data-journey-dot>
              <circle r="9" fill="#ff9c3c" opacity=".2" />
              <circle r="4" fill="#ffad59" />
            </g>
          </svg>
          <ol className="mx-auto grid max-w-2xl gap-7 group-data-[animated]/journey:max-w-none">
            {steps.map(({ label, title, description }, index) => (
              <li key={label} data-journey-chapter className={`max-w-sm group-data-[animated]/journey:[grid-area:1/1] group-data-[animated]/journey:w-[88%] md:group-data-[animated]/journey:w-[39%] ${index % 2 ? "justify-self-end text-right md:text-left" : "md:text-right"}`}>
                <p className="border-t border-[#ff9c3c]/35 pt-3 text-sm font-medium text-[#ff9c3c]">{label}</p>
                <h3 className="mt-2 text-2xl leading-tight font-bold tracking-tight sm:text-4xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
