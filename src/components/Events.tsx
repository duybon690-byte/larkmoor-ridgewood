import { btnLine, heading, kicker, sectionPad, wrap } from "@/components/classes";

const events = [
  {
    month: "Jan",
    day: "22",
    title: "Retiring in New Jersey Without Overpaying the IRS",
    detail:
      "Thursday, 6:30–8:00 p.m. · Larkmoor Ridgewood office, 2nd-floor community room · with Brian Sullivan, CPA",
  },
  {
    month: "Feb",
    day: "11",
    title: "Social Security Claiming for Couples",
    detail:
      "Wednesday, 10:00–11:30 a.m. · Larkmoor Ridgewood office · with Michael DeAngelis, CFP®",
  },
  {
    month: "Mar",
    day: "05",
    title: "Women & Wealth: Planning Through Life's Transitions",
    detail:
      "Thursday, 6:30–8:00 p.m. · Virtual via Zoom · with Rachel Kim, CFP®, CDFA®",
  },
];

export function Events() {
  return (
    <section id="events" className={`${sectionPad} scroll-mt-[76px]`}>
      <div className={wrap}>
        <span className={kicker}>Upcoming events in Ridgewood</span>
        <h2 className={heading}>Free workshops. No pitch. Light refreshments.</h2>
        <div className="mt-10 border-t-2 border-char">
          {events.map((event) => (
            <article
              key={event.title}
              className="grid grid-cols-[110px_1fr_auto] items-center gap-[30px] border-b border-line py-[26px] max-[980px]:grid-cols-[80px_1fr] max-[980px]:gap-[18px]"
            >
              <div className="rounded-[4px] border-2 border-char py-2 text-center">
                <small className="-mt-2 mb-1.5 block bg-char py-[3px] text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
                  {event.month}
                </small>
                <b className="text-[30px] leading-none">{event.day}</b>
              </div>
              <div>
                <h3 className="text-[20px]">{event.title}</h3>
                <p className="text-[14.5px] text-slate">{event.detail}</p>
              </div>
              <a
                href="#visit"
                className={`${btnLine} max-[980px]:col-start-2 max-[980px]:justify-self-start`}
              >
                Reserve a Seat
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
