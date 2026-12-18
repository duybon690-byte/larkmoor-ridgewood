import Image from "next/image";
import { heading, kicker, sectionPad, wrap } from "@/components/classes";

const people = [
  {
    name: "Michael DeAngelis, CFP®",
    role: "Managing Partner, Ridgewood",
    bio: "Ridgewood High alum. 22 years advising pre-retirees, many of them commuting teachers and nurses.",
    src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    alt: "Michael DeAngelis",
  },
  {
    name: "Rachel Kim, CFP®, CDFA®",
    role: "Senior Wealth Advisor",
    bio: "Specializes in divorce financial planning and helping women navigate major life transitions.",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    alt: "Rachel Kim",
  },
  {
    name: "Brian Sullivan, CPA",
    role: "Tax Planning Advisor",
    bio: "Former partner at a Paramus accounting firm. Handles NJ-to-Florida domicile changes weekly.",
    src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80",
    alt: "Brian Sullivan",
  },
  {
    name: "Natalie Ortiz",
    role: "Client Service Associate",
    bio: "Your first call for transfers, RMDs and paperwork. Fluent in Spanish. Has never lost a form.",
    src: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
    alt: "Natalie Ortiz",
  },
];

export function Team() {
  return (
    <section id="team" className={`${sectionPad} scroll-mt-[76px] bg-oat`}>
      <div className={wrap}>
        <div className="mb-11 flex items-end justify-between gap-[30px] max-[980px]:flex-col max-[980px]:items-start">
          <div>
            <span className={kicker}>Meet your Ridgewood team</span>
            <h2 className={heading}>Real people. Local office. Direct lines.</h2>
          </div>
          <p className="max-w-[460px] text-slate">
            Every Larkmoor client works with a lead advisor and a client service
            associate. You&apos;ll always know who to call — and they&apos;ll already know
            your file.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-[22px] max-[980px]:grid-cols-2 max-[560px]:grid-cols-1">
          {people.map((person) => (
            <article key={person.name} className="overflow-hidden rounded-[6px] bg-white">
              <div className="relative aspect-[1/1.1]">
                <Image
                  src={person.src}
                  alt={person.alt}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="px-5 pt-[18px] pb-[22px]">
                <h3 className="text-[19px] tracking-[-0.01em]">{person.name}</h3>
                <p className="text-[13.5px] font-semibold text-brick">{person.role}</p>
                <p className="mt-2 text-sm text-slate">{person.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
