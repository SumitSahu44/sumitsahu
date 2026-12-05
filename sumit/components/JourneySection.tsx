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

    motion.add(
      {
        desktop: "(prefers-reduced-motion: no-preference) and (min-height: 440px) and (min-width: 768px)",
        mobile: "(prefers-reduced-motion: no-preference) and (min-height: 440px) and (max-width: 767px)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.desktop);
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
          const chapterInterval = 0.7;
          const fadeDuration = 0.2;
          const sequenceDuration = chapters.length * chapterInterval + fadeDuration;
          const t = progress * sequenceDuration;
          const firstPeak = fadeDuration + (chapterInterval - fadeDuration) * 0.5;

          // Continuous zig-zag wave synced to chapter peaks: Left (-1) -> Right (+1) -> Left (-1)
          let dir: number;
          if (t <= firstPeak) {
            dir = -(0.3 + 0.7 * ease(clamp(t / firstPeak)));
          } else {
            const totalPeakSpan = Math.max(1, chapters.length - 1) * chapterInterval;
            const waveProgress = clamp((t - firstPeak) / totalPeakSpan);
            const phase = waveProgress * Math.max(1, chapters.length - 1);
            dir = -Math.cos(Math.PI * phase);
          }

          chapters.forEach((chapter, index) => {
            const chapterProgress = clamp(t - index * chapterInterval);
            const arrival = ease(clamp(chapterProgress / chapterInterval));
            const fadeIn = ease(clamp(chapterProgress / fadeDuration));
            const fadeOut = ease(clamp((chapterProgress - chapterInterval) / fadeDuration));
            const opacity = fadeIn * (1 - fadeOut);

            // Each card enters from its own side (Left -> Right -> Left) for a clean zig-zag flow
            const side = index % 2 === 0 ? -1 : 1;
            const x = side * (1 - arrival) * (isDesktop ? 32 : 20);
            const z = isDesktop ? -460 * (1 - arrival) : -240 * (1 - arrival);

            chapter.style.visibility = opacity > 0 ? "visible" : "hidden";
            chapter.style.opacity = String(opacity);
            chapter.style.transform = `perspective(600px) translate3d(${x}%, 0, ${z}px) scale(${0.3 + 0.7 * arrival})`;
          });

          const tipX = 120 + dir * (isDesktop ? 48 + 38 * progress : 52 + 36 * progress);
          const tipY = isDesktop ? 66 - progress * 44 : 24 - progress * 14;
          const bendX = 120 + (120 - tipX) * 0.35;
          const shoulderY = tipY + (isDesktop ? 62 : 54);

          trail.setAttribute("d", [
            "M 117 2000",
            `V ${shoulderY + 34}`,
            `C 117 ${shoulderY + 7}, ${bendX - 1} ${shoulderY + 4}, ${bendX - 1} ${shoulderY}`,
            `S ${tipX} ${tipY + 19}, ${tipX} ${tipY}`,
            `C ${tipX + 1} ${tipY + 19}, ${bendX + 1} ${shoulderY - 15}, ${bendX + 1} ${shoulderY}`,
            `S 123 ${shoulderY + 7}, 123 ${shoulderY + 34}`,
            "V 2000 Z",
          ].join(" "));
          dot.setAttribute("transform", `translate(${tipX} ${tipY}) scale(${0.95 - 0.25 * progress})`);
        };
        renderScene();

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${section.clientHeight * 2.5}`,
            pin: true,
            scrub: 0.75,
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
      }
    );

    return () => motion.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="group/journey relative isolate z-10 overflow-hidden border-y border-white/10 bg-[#11100f] px-5 py-12 text-[#f5f0e7] data-[animated]:flex data-[animated]:min-h-dvh data-[animated]:flex-col data-[animated]:pt-28 data-[animated]:pb-0 sm:px-8 sm:data-[animated]:pt-32 md:px-12 md:data-[animated]:grid md:data-[animated]:content-center md:data-[animated]:py-12"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col md:block">
        <h2 id="journey-heading" className="relative mx-auto w-fit text-center text-[clamp(2.5rem,11vw,9rem)] leading-none font-black tracking-[-0.075em] whitespace-nowrap uppercase">
          <span data-journey-outline className="[-webkit-text-stroke:1px_#f5f0e7]">My journey</span>
          <span data-journey-fill aria-hidden="true" className="pointer-events-none absolute inset-0">My journey</span>
        </h2>

        <div className="relative mt-4 flex flex-1 flex-col md:mt-10 md:block">
          <ol className="relative z-10 mx-auto grid w-full max-w-2xl flex-1 content-center gap-7 py-4 group-data-[animated]/journey:max-w-none md:flex-none md:py-0">
            {steps.map(({ label, title, description }, index) => (
              <li
                key={label}
                data-journey-chapter
                className={`max-w-sm group-data-[animated]/journey:[grid-area:1/1] group-data-[animated]/journey:w-[90%] md:group-data-[animated]/journey:w-[39%] ${
                  index % 2
                    ? "justify-self-end text-right md:text-left"
                    : "justify-self-start text-left md:text-right"
                }`}
              >
                <p className="border-t border-[#ff9c3c]/35 pt-3 text-sm font-medium text-[#ff9c3c]">{label}</p>
                <h3 className="mt-2 text-[1.7rem] leading-tight font-bold tracking-tight sm:text-4xl">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75 sm:text-base">{description}</p>
              </li>
            ))}
          </ol>

          <div className="relative mt-auto h-44 w-full shrink-0 sm:h-52 md:static md:mt-0 md:h-auto md:w-auto">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 160"
              className="pointer-events-none absolute left-1/2 top-0 hidden w-36 -translate-x-1/2 overflow-visible group-data-[animated]/journey:block sm:w-40 md:top-1/4 md:w-[22%]"
            >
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
          </div>
        </div>
      </div>
    </section>
  );
}
