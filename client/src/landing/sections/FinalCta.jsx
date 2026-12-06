import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../components/Reveal.jsx";

export default function FinalCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-white px-6 py-14 text-center shadow-[0_1px_3px_0_rgba(15,23,42,0.04),0_4px_14px_-2px_rgba(15,23,42,0.05)] sm:px-12 md:py-20">
            <p className="flex items-center justify-center gap-2.5 text-[13px] font-semibold text-[#0f766e]">
              <span aria-hidden="true" className="h-px w-6 bg-[#0f766e]/50" />
              Get started
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#172b35] sm:text-[2.5rem]">
              Bring Your Hospital Operations Together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-[1.7] text-[#52656e]">
              Experience a more connected way to manage hospital operations with Nivora Care.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/login"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0f766e] px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(15,118,110,0.65)] transition-all duration-150 hover:-translate-y-px hover:bg-[#115e59] active:translate-y-0"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex h-11 items-center rounded-lg bg-white px-7 text-[15px] font-semibold text-[#172b35] ring-1 ring-[#dce5e8] transition-all duration-150 hover:-translate-y-px hover:text-[#0f766e] hover:ring-[#0f766e]/40 active:translate-y-0"
              >
                Sign In
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
