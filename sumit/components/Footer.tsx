import { ArrowUp } from "lucide-react";
import { contactEmail } from "@/components/ContactLinks";
import FoldText from "@/components/FoldText";

export default function Footer() {
  return (
    <footer aria-label="Site footer" className="relative isolate overflow-hidden border-t border-white/10 px-5 text-white sm:px-8 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-center pt-8 pb-5 sm:pt-12 sm:pb-8">
          <p className="text-center text-[clamp(2rem,12.8vw,11rem)] leading-[0.9] font-black tracking-[-0.075em] whitespace-nowrap text-[#f5f2ec]">
            <FoldText
              text="SUMIT SAHU"
              trigger="hover"
              hoverRefold
              refoldRadius={140}
              refoldAngle={45}
              style={{ fontSize: "inherit", fontWeight: "inherit", letterSpacing: "inherit", lineHeight: "inherit" }}
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-white/15 py-3 sm:py-4">
          <a href={`mailto:${contactEmail}`} className="inline-flex min-h-11 max-w-full items-center text-sm break-all text-white/70 transition-colors hover:text-white">
            {contactEmail}
          </a>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-2 text-sm whitespace-nowrap text-white/70 transition-colors hover:text-white">
            Back to top
            <ArrowUp size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
