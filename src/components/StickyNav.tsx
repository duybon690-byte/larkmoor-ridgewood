import { btn, wrap } from "@/components/classes";

const links = [
  { href: "#team", label: "Our Team" },
  { href: "#help", label: "How We Help" },
  { href: "#events", label: "Events" },
  { href: "#visit", label: "Visit Us" },
];

export function StickyNav() {
  return (
    <nav aria-label="Primary" className="sticky top-0 z-20 border-b border-line bg-white">
      <div className={`${wrap} flex h-[76px] items-center justify-between`}>
        <a
          href="#top"
          className="flex items-baseline gap-2 text-[22px] font-extrabold tracking-[-0.03em] no-underline max-[560px]:text-[19px]"
        >
          Larkmoor{" "}
          <span className="font-serif text-[15px] font-medium italic text-brick">
            Financial
          </span>
        </a>
        <div className="flex items-center gap-7 text-[15px] font-medium">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="no-underline max-[980px]:hidden">
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`${btn} max-[560px]:px-3 max-[560px]:py-2.5 max-[560px]:text-[13px]`}
          >
            Book a Free Consultation
          </a>
        </div>
      </div>
    </nav>
  );
}
