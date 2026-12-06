import { ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, RevealGroup } from "../components/Reveal.jsx";
import { FEATURES } from "../data.js";

/* Bento rhythm: full → pair → triple → pair → full (6-col desktop grid). */
const SPANS = [
  "md:col-span-2 lg:col-span-6",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "md:col-span-2 lg:col-span-3",
  "md:col-span-2 lg:col-span-6",
];

const RECORD_SECTIONS = [
  "Demographics",
  "Clinical history",
  "Vitals & monitoring",
  "Orders & results",
  "Documents",
];

const ADMIN_CAPABILITIES = [
  "Staff & attendance",
  "Departments",
  "Hospital calendar",
  "Operating theatre",
  "Equipment upkeep",
  "Insurance claims",
  "Hospital settings",
  "Audit logs",
];

function WideCardVisual({ items }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.07] p-4">
      <ul className="divide-y divide-white/10">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 py-2.5 text-[13.5px] font-medium text-white/90"
          >
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7fe0c6]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Platform features"
            title="Nine capabilities your hospital uses every day."
            lede="Each module is a working part of the product today — shown here with the visual treatment and depth it has in the application."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6" stagger={0.06}>
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const wide = index === 0 || index === FEATURES.length - 1;

            if (wide) {
              const isRecords = feature.id === "patients";
              return (
                <article
                  key={feature.id}
                  className={`${SPANS[index]} rounded-2xl bg-[#0f766e] p-6 text-white md:p-7`}
                >
                  <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.015em]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.65] text-white/90">
                        {feature.description}
                      </p>
                      <p className="mt-4 text-[12.5px] font-medium text-[#c8f0e4]">{feature.meta}</p>
                    </div>
                    <WideCardVisual items={isRecords ? RECORD_SECTIONS : ADMIN_CAPABILITIES} />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={feature.id}
                className={`${SPANS[index]} flex flex-col rounded-2xl bg-[#f7f6f3] p-6`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0f766e] shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-[#172b35]">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-[1.65] text-[#52656e]">
                  {feature.description}
                </p>
                <p className="mt-5 text-[12.5px] font-medium text-[#0f766e]">{feature.meta}</p>
              </article>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl text-[13.5px] leading-relaxed text-[#52656e]">
            <span className="font-semibold text-[#172b35]">Shipped, not roadmap.</span>{" "}
            Every capability described on this page exists in the current application. This page
            does not present planned functionality as available — the in-app modules remain the
            source of truth.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
