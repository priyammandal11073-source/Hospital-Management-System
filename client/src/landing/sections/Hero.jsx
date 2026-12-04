import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import DashboardPreview from "../components/DashboardPreview.jsx";
import { scrollToId, prefersReducedMotion } from "../utils.js";

const HERO_META = [
  "Patient records",
  "Appointments",
  "EMR",
  "Pharmacy",
  "Diagnostics",
  "Radiology",
  "Emergency",
  "Billing",
];

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 12, opacity: 0, duration: 0.45 })
        .from(".hero-line", { y: 28, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.2")
        .from(".hero-sub", { y: 18, opacity: 0, duration: 0.55 }, "-=0.42")
        .from(".hero-cta", { y: 14, opacity: 0, duration: 0.5 }, "-=0.35")
        .from(".hero-preview", { y: 34, opacity: 0, scale: 0.985, duration: 0.85 }, "-=0.7")
        .from(".hero-meta", { y: 12, opacity: 0, duration: 0.5 }, "-=0.45");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="scroll-mt-24 pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className="lg:col-span-5">
            <p className="hero-eyebrow inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#0f766e] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0f766e]" />
              Hospital Management Platform
            </p>

            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#172b35] sm:text-5xl lg:text-[3.5rem]">
              <span className="hero-line block">Smarter Hospital Management.</span>
              <span className="hero-line block text-[#0f766e]">Better Patient Care.</span>
            </h1>

            <p className="hero-sub mt-5 max-w-xl text-[17px] leading-[1.65] text-[#52656e]">
              One connected platform to manage hospital operations, coordinate medical teams,
              streamline patient workflows and make healthcare administration simpler.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0f766e] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(15,118,110,0.65)] transition-all duration-150 hover:-translate-y-px hover:bg-[#115e59] active:translate-y-0"
              >
                Explore Platform
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/login"
                className="inline-flex h-11 items-center rounded-lg bg-white px-6 text-[15px] font-semibold text-[#172b35] ring-1 ring-[#dce5e8] transition-all duration-150 hover:-translate-y-px hover:text-[#0f766e] hover:ring-[#0f766e]/40 active:translate-y-0"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Product visual */}
          <div className="hero-preview lg:col-span-7">
            <DashboardPreview />
          </div>
        </div>

        {/* Module labels — contextual, not decorative */}
        <div className="hero-meta mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e4e9e9] pt-5 text-[13px] text-[#52656e]">
          <span className="font-semibold text-[#172b35]">One system for</span>
          {HERO_META.map((label) => (
            <span key={label} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0f766e]/60" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
