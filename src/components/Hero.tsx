import Image from "next/image";
import { btn, btnLine, kicker } from "@/components/classes";

export function Hero() {
  return (
    <header className="relative flex min-h-[600px] items-end">
      <Image
        src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=2000&q=80"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_60%]"
      />
      <div className="hero-box relative z-[2] max-w-[620px] border-t-[6px] border-brick bg-cream px-12 pt-[46px] pb-11 max-[980px]:px-7 max-[980px]:py-[34px]">
        <span className={kicker}>Larkmoor Financial · Ridgewood, NJ</span>
        <h1 className="mt-3 mb-4 text-[clamp(36px,4.2vw,54px)]">
          Your neighbors in{" "}
          <span className="font-serif font-medium italic tracking-normal">
            Bergen County
          </span>{" "}
          for financial planning.
        </h1>
        <p className="text-[18px] text-slate">
          We&apos;re a team of nine planners and advisors working out of a renovated
          1920s storefront on East Ridgewood Avenue. Come in for coffee, bring
          your statements, and leave with a plan.
        </p>
        <div className="mt-[26px] flex flex-wrap gap-3">
          <a href="#visit" className={btn}>
            Schedule a Free Consultation
          </a>
          <a href="tel:+12016523380" className={btnLine}>
            Call (201) 652-3380
          </a>
        </div>
        <div className="mt-6 flex gap-[18px] border-t border-line pt-5 text-[14.5px] text-slate max-[560px]:flex-col max-[560px]:gap-1">
          <span>
            <b className="text-char">48 East Ridgewood Ave.</b>
            <br />
            Ridgewood, NJ 07450
          </span>
          <span>
            <b className="text-char">Mon–Fri 8:30–5:30</b>
            <br />
            Saturdays by appointment
          </span>
        </div>
      </div>
    </header>
  );
}
