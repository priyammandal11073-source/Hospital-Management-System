import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { WORKFLOW_STEPS } from "../data.js";
import { prefersReducedMotion } from "../utils.js";

gsap.registerPlugin(ScrollTrigger);

export default function Workflow() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      // Draw the connector as the section enters the viewport.
      gsap.fromTo(
        ".flow-fill-h",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 72%", end: "bottom 70%", scrub: 0.4 },
        }
      );
      gsap.fromTo(
        ".flow-fill-v",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 72%", end: "bottom 70%", scrub: 0.4 },
        }
      );
      // Steps settle in, one after another.
      gsap.from(".flow-step", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: root, start: "top 78%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="workflow" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Hospital workflow"
            title="From registration to billing, one continuous record."
            lede="A patient moves through six stages. Each hand-off is recorded in the same system, so every team picks up where the previous one stopped."
            align="center"
          />
        </Reveal>

        <div ref={rootRef} className="relative mt-16">
          {/* Desktop rail */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[22px] hidden h-px bg-[#dfe6e6] md:block"
          />
          <span
            aria-hidden="true"
            className="flow-fill-h absolute inset-x-0 top-[22px] hidden h-px origin-left bg-[#0f766e] md:block"
          />
          {/* Mobile rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-[22px] top-0 w-px bg-[#dfe6e6] md:hidden"
          />
          <span
            aria-hidden="true"
            className="flow-fill-v absolute bottom-8 left-[22px] top-0 w-px origin-top bg-[#0f766e] md:hidden"
          />

          <ol className="grid gap-7 md:grid-cols-6 md:gap-4">
            {WORKFLOW_STEPS.map(({ step, title, icon: Icon, note }) => (
              <li key={step} className="flow-step relative flex gap-4 md:block">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0f766e] ring-1 ring-[#dce5e8]">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div className="md:mt-4 md:pr-3">
                  <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#0f766e]">
                    STEP {step}
                  </p>
                  <h3 className="mt-1 text-[15.5px] font-semibold leading-snug text-[#172b35]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#52656e]">{note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-12 max-w-2xl rounded-xl bg-[#f7f6f3] px-5 py-4 text-center text-[13.5px] leading-relaxed text-[#52656e]">
            The stages are connected through shared records. How much of each hand-off is
            automated depends on the module — the application itself shows what is recorded,
            queued or reviewed by a person.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
