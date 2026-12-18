import { heading, kicker, sectionPad, wrap } from "@/components/classes";

const reviews = [
  {
    quote:
      "Mike walked us through my teacher's pension options three different ways until it clicked. We retired in June and haven't looked back.",
    name: "Linda & Paul R.",
    meta: "Glen Rock · clients since 2014",
  },
  {
    quote:
      "Rachel was the calm in the middle of the worst year of my life. She made sure I kept the house and understood every number.",
    name: "Jennifer M.",
    meta: "Wyckoff · client since 2019",
  },
  {
    quote:
      "Brian saved us more on our first Roth conversion plan than we paid in fees that year. And they actually return calls.",
    name: "Steve T.",
    meta: "Ridgewood · client since 2021",
  },
];

export function Reviews() {
  return (
    <section className={`${sectionPad} bg-cream`} aria-labelledby="reviews-heading">
      <div className={wrap}>
        <span className={kicker}>What Ridgewood clients say</span>
        <h2 id="reviews-heading" className={heading}>
          In their words.
        </h2>
        <div className="mt-10 grid grid-cols-3 gap-6 max-[980px]:grid-cols-1">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rounded-[6px] border-l-4 border-brick bg-white p-[30px]"
            >
              <blockquote className="font-serif text-[18px] leading-[1.5] font-medium">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-[18px] text-sm text-slate">
                <b className="text-char">{review.name}</b> · {review.meta}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 text-[12.5px] text-slate">
          Testimonials are from current clients who were not compensated for their
          statements. No conflicts of interest exist. These experiences may not be
          representative of all clients and are not a guarantee of future
          performance or success.
        </p>
      </div>
    </section>
  );
}
