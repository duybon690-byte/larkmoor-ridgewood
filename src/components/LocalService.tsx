import Image from "next/image";

const towns = [
  "Ridgewood",
  "Glen Rock",
  "Ho-Ho-Kus",
  "Wyckoff",
  "Saddle River",
  "Upper Saddle River",
  "Franklin Lakes",
  "Allendale",
  "Mahwah",
  "Paramus",
  "Fair Lawn",
  "Wayne",
];

export function LocalService() {
  return (
    <section aria-labelledby="local-heading">
      <div className="grid grid-cols-2 max-[980px]:grid-cols-1">
        <div className="relative min-h-[560px] max-[980px]:min-h-[320px]">
          <Image
            src="https://images.unsplash.com/photo-1581579186913-45ac3e6efe93?auto=format&fit=crop&w=1400&q=80"
            alt="Family playing with their dog in a backyard"
            fill
            sizes="(max-width: 980px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="bg-char px-[70px] py-[90px] text-[#eee] max-[980px]:px-7 max-[980px]:py-[60px]">
          <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#e59a83]">
            Serving northern New Jersey
          </span>
          <h2 id="local-heading" className="mt-3 text-[clamp(32px,3.4vw,44px)] text-white">
            Clients from across Bergen &amp; Passaic counties.
          </h2>
          <p className="mt-4 text-[#bdbdbd]">
            Meet us in the office, at your kitchen table or on Zoom. We&apos;re 25
            minutes from most of North Jersey and right across from the Ridgewood
            train station.
          </p>
          <ul className="mt-7 columns-2 list-none text-[15.5px] text-[#cfcfcf] max-[560px]:columns-1">
            {towns.map((town) => (
              <li key={town} className="break-inside-avoid border-b border-[#3a3a3a] py-[7px]">
                {town}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
