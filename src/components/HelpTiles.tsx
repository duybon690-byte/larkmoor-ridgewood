import type { ReactNode } from "react";
import { heading, kicker, sectionPad, wrap } from "@/components/classes";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      strokeWidth={1.6}
      className="mb-4 h-9 w-9 fill-none stroke-brick"
    >
      {children}
    </svg>
  );
}

const tiles: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "“Can we afford to stay in New Jersey?”",
    body: "Retirement projections that account for property taxes, NJ income tax and the realistic cost of downsizing — or not.",
    icon: (
      <Icon>
        <path d="M3 20h18M5 20V10l7-5 7 5v10M9 20v-6h6v6" />
      </Icon>
    ),
  },
  {
    title: "“When should I retire?”",
    body: "Pension elections, Social Security timing and a written income plan for the first ten years of retirement.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </Icon>
    ),
  },
  {
    title: "“Is my portfolio built right?”",
    body: "A second opinion on your 401(k), IRAs and brokerage accounts, including fees you may not know you're paying.",
    icon: (
      <Icon>
        <path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6" />
      </Icon>
    ),
  },
  {
    title: "“What happens to my taxes?”",
    body: "Roth conversions, NJ pension exclusions and coordinating with your CPA so April is never a surprise.",
    icon: (
      <Icon>
        <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
      </Icon>
    ),
  },
  {
    title: "“How do we help the kids?”",
    body: "NJBEST 529 plans, first-home gifts and estate documents that keep everyone on good terms.",
    icon: (
      <Icon>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M13.5 20c0-2.3 1.5-4 3.5-4s3.5 1.7 3.5 4" />
      </Icon>
    ),
  },
  {
    title: "“I just lost my spouse.”",
    body: "A patient, step-by-step process for survivor benefits, account retitling and decisions that can wait.",
    icon: (
      <Icon>
        <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
      </Icon>
    ),
  },
];

export function HelpTiles() {
  return (
    <section id="help" className={`${sectionPad} scroll-mt-[76px]`}>
      <div className={wrap}>
        <span className={kicker}>How we help</span>
        <h2 className={`${heading} max-w-[640px]`}>
          Planning for the questions you&apos;re actually asking.
        </h2>
        <div className="mt-11 grid grid-cols-3 gap-[22px] max-[980px]:grid-cols-1">
          {tiles.map((tile) => (
            <article
              key={tile.title}
              className="rounded-[6px] border border-line px-7 py-[30px] transition-all duration-200 hover:border-brick hover:shadow-[0_10px_30px_-18px_rgba(155,61,46,0.5)]"
            >
              {tile.icon}
              <h3 className="mb-2 text-[20px]">{tile.title}</h3>
              <p className="text-[15px] text-slate">{tile.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
