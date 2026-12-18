import { wrap } from "@/components/classes";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] pt-14 pb-9 text-[13px] text-[#a3a3a3]">
      <div className={wrap}>
        <div className="mb-[26px] flex flex-wrap justify-between gap-5 border-b border-[#333] pb-[26px] text-[15px] text-[#e6e6e6]">
          <strong>Larkmoor Financial</strong>
          <span>Ridgewood · Morristown · Red Bank · Princeton · Montclair</span>
          <span>(201) 652-3380</span>
        </div>
        <p className="mb-2.5 max-w-[1000px]">
          *Firm-wide assets under management as of September 30, 2025. Larkmoor
          Financial Advisors, LLC is an SEC-registered investment adviser.
          Registration does not imply a certain level of skill or training.
        </p>
        <p className="mb-2.5 max-w-[1000px]">
          Workshops are educational and do not constitute an offer to buy or sell
          securities. Larkmoor does not provide legal advice. Tax services are
          provided through Larkmoor Tax Services, LLC, an affiliated entity.
          Investing involves risk, including loss of principal.
        </p>
        <p className="mb-2.5 max-w-[1000px]">
          © 2026 Larkmoor Financial Advisors, LLC · Privacy · Form CRS ·
          Accessibility
        </p>
      </div>
    </footer>
  );
}
