import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, RevealGroup } from "../components/Reveal.jsx";
import { FEATURES } from "../data.js";

/**
 * Platform overview. Left column introduces Nivora Care (anchor: about),
 * right column is a numbered rail showing how the nine modules connect
 * (anchor: departments).
 */
export default function PlatformOverview() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Introduction */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="About Nivora Care"
                title="Nine hospital functions. One operating record."
                lede="Nivora Care is a hospital management platform that connects the departments of a hospital into a single system — so registration, clinical care, diagnostics, pharmacy, emergency and finance all work from the same record instead of separate spreadsheets and tools."
              />
              <div className="mt-7 space-y-3.5">
                {[
                  "One patient identity across every department and portal",
                  "Role-specific workspaces for each team in the hospital",
                  "Front desk, clinical, pharmacy and finance views in sync",
                ].map((point) => (
                  <p key={point} className="flex items-start gap-3 text-[15px] text-[#172b35]">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]"
                    />
                    {point}
                  </p>
                ))}
              </div>
              <p className="mt-7 rounded-xl bg-white px-4 py-3.5 text-[13.5px] leading-relaxed text-[#52656e] shadow-[0_1px_3px_0_rgba(15,23,42,0.04),0_4px_14px_-2px_rgba(15,23,42,0.05)]">
                Below: how the platform maps to the way your hospital already runs — department by
                department.
              </p>
            </Reveal>
          </div>

          {/* Connected module rail */}
          <div id="departments" className="scroll-mt-28 lg:col-span-7">
            <RevealGroup className="relative" stagger={0.06}>
              {/* Vertical connector behind the rail */}
              <span
                aria-hidden="true"
                className="absolute bottom-[27px] left-[17px] top-[27px] w-px bg-[#dfe6e6]"
              />
              <ol className="space-y-1.5">
                {FEATURES.map(({ id, title, icon: Icon, summary }, index) => (
                  <li key={id} className="group relative flex gap-4 rounded-xl px-1 py-3.5">
                    <span className="relative flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#eef4f3] text-[11px] font-semibold tabular-nums text-[#0f766e] ring-4 ring-[#f7f6f3] transition-colors duration-150 group-hover:bg-[#0f766e] group-hover:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#8b9aa0] transition-colors duration-150 group-hover:text-[#0f766e]" />
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-semibold text-[#172b35]">{title}</h3>
                        <p className="mt-0.5 text-[14.5px] leading-relaxed text-[#52656e]">
                          {summary}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
