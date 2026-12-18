import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { heading, kicker, sectionPad, wrap } from "@/components/classes";

export function Visit() {
  return (
    <section id="visit" className={`${sectionPad} scroll-mt-[76px]`}>
      <div className={`${wrap} grid grid-cols-[1fr_1.1fr] gap-[60px] max-[980px]:grid-cols-1 max-[980px]:gap-10`}>
        <div className="overflow-hidden rounded-[6px] border border-line">
          <div className="relative h-[280px]">
            <Image
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80"
              alt="Inside the Larkmoor Ridgewood office"
              fill
              sizes="(max-width: 980px) 100vw, 540px"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-[18px] px-7 py-[26px] text-[15px] max-[560px]:grid-cols-1">
            <div>
              <h4 className="mb-1 text-[13px] font-bold uppercase tracking-[0.1em] text-brick">
                Address
              </h4>
              48 East Ridgewood Avenue
              <br />
              Suite 200
              <br />
              Ridgewood, NJ 07450
            </div>
            <div>
              <h4 className="mb-1 text-[13px] font-bold uppercase tracking-[0.1em] text-brick">
                Hours
              </h4>
              Mon–Fri: 8:30 a.m.–5:30 p.m.
              <br />
              Sat: by appointment
              <br />
              Sun: closed
            </div>
            <div>
              <h4 className="mb-1 text-[13px] font-bold uppercase tracking-[0.1em] text-brick">
                Phone
              </h4>
              <a href="tel:+12016523380" className="underline">
                (201) 652-3380
              </a>
            </div>
            <div>
              <h4 className="mb-1 text-[13px] font-bold uppercase tracking-[0.1em] text-brick">
                Parking
              </h4>
              Free 2-hour parking in the Hudson Street lot behind our building.
            </div>
          </div>
        </div>
        <div>
          <span className={kicker}>Visit us</span>
          <h2 className={heading}>Book a free 30-minute consultation.</h2>
          <p className="mt-3 text-slate">
            In person or virtual. We&apos;ll review where you stand, answer your
            questions honestly and tell you if we&apos;re not the right fit.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
