import { heading, kicker, sectionPad, wrap } from "@/components/classes";

const stats = [
  { value: "1,140", label: "Bergen County households served" },
  { value: "$2.6B", label: "Firm-wide assets under management*" },
  { value: "9", label: "Advisors & planners in Ridgewood" },
  { value: "2011", label: "Ridgewood office opened" },
];

export function IntroStats() {
  return (
    <section className={sectionPad}>
      <div className={`${wrap} grid grid-cols-[1.2fr_1fr] items-start gap-20 max-[980px]:grid-cols-1 max-[980px]:gap-10`}>
        <div>
          <span className={kicker}>Welcome to the Ridgewood office</span>
          <h2 className={heading}>Big-firm resources. A team that knows your street.</h2>
          <p className="mt-[18px] text-slate">
            Larkmoor Financial has offices in five New Jersey towns, but each one
            runs like a local practice. Our Ridgewood advisors live in Glen Rock,
            Wyckoff, Ho-Ho-Kus and Ridgewood itself. They coach Little League, sit
            on the library board and understand what a $19,000 property tax bill
            does to a retirement budget.
          </p>
          <p className="mt-[18px] text-slate">
            Behind them sits a 60-person firm with in-house CPAs, a dedicated
            investment committee and a client service team that picks up the phone
            by the third ring.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-0.5 border-2 border-line bg-line">
          {stats.map((stat) => (
            <div key={stat.value} className="bg-white px-[26px] py-7">
              <b className="block text-[38px] leading-none font-extrabold tracking-[-0.03em] text-brick">
                {stat.value}
              </b>
              <span className="text-sm text-slate">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
