"use client";

import { useEffect, useRef } from "react";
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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference) and (min-height: 440px)", () => {
      const heading = section.querySelector("[data-journey-outline]");
      const fill = section.querySelector("[data-journey-fill]");
      const dot = section.querySelector<HTMLElement>("[data-journey-dot]");
      const chapters = gsap.utils.toArray<HTMLElement>("[data-journey-chapter]", section);
      if (!dot) return;

      gsap.set(section, { attr: { "data-animated": "" } });
      gsap.set(heading, { color: "transparent" });
      const playhead = { time: 0 };
      const clamp = gsap.utils.clamp(0, 1);
      const ease = gsap.parseEase("sine.inOut");
      const renderScene = () => {
        const progress = clamp(playhead.time / 3.3);
        const zigzag = (1 - 2 * Math.acos(Math.cos(progress * Math.PI * 5 + Math.PI / 2)) / Math.PI);
        const dotX = zigzag * (24 + 44 * progress);
        const dotZ = -740 + 890 * progress;
        dot.style.transform = `translate3d(${dotX}px, 0, ${dotZ}px) scale(${0.48 + 0.52 * progress})`;
        dot.style.opacity = String(0.48 + 0.52 * progress);

        chapters.forEach((chapter, index) => {
          const chapterProgress = clamp(progress * chapters.length - index);
          const arrival = ease(clamp(chapterProgress / 0.74));
          const departure = clamp((chapterProgress - 0.74) / 0.26);
          const opacity = clamp(chapterProgress / 0.2) * (1 - departure);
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
        dot.style.removeProperty("transform");
        dot.style.removeProperty("opacity");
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
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-24 place-items-center [perspective:420px] group-data-[animated]/journey:grid md:inset-y-0 md:left-1/2 md:right-auto md:h-auto md:w-40 md:-translate-x-1/2">
            <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#ff9c3c]/35 to-transparent" />
            <div className="absolute size-16 rounded-full border border-[#ff9c3c]/20 md:size-24" />
            <div className="absolute size-10 rounded-full border border-[#ff9c3c]/30 md:size-14" />
            <div data-journey-dot className="size-6 rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff1d9,#ff9c3c_48%,#a33a08_100%)] shadow-[0_0_24px_#ff8c0070]" />
          </div>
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
