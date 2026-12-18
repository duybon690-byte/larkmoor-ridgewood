"use client";

import { useState, type FormEvent } from "react";
import { btn } from "@/components/classes";

const fieldClass =
  "w-full rounded-[4px] border-[1.5px] border-[#d6ccbc] bg-white px-[14px] py-3 text-char focus:border-brick focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mt-[26px] rounded-[6px] bg-oat p-[26px]" role="status">
        <h3 className="mb-[6px] text-[1.17em]">Thanks — we&apos;ll call you soon.</h3>
        <p>
          Natalie from our Ridgewood office will reach out within one business day
          to confirm a time.
        </p>
      </div>
    );
  }

  return (
    <form
      id="lkForm"
      className="mt-[26px] grid grid-cols-2 gap-4 max-[560px]:grid-cols-1"
      onSubmit={onSubmit}
    >
      <div>
        <label htmlFor="a1" className="mb-[5px] block text-sm font-semibold">
          Full name
        </label>
        <input id="a1" name="name" autoComplete="name" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="a2" className="mb-[5px] block text-sm font-semibold">
          Phone
        </label>
        <input
          id="a2"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          className={fieldClass}
        />
      </div>
      <div className="col-span-full">
        <label htmlFor="a3" className="mb-[5px] block text-sm font-semibold">
          Email
        </label>
        <input
          id="a3"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="a4" className="mb-[5px] block text-sm font-semibold">
          Preferred meeting
        </label>
        <select id="a4" name="meeting" className={fieldClass} defaultValue="In the Ridgewood office">
          <option>In the Ridgewood office</option>
          <option>Video call</option>
          <option>Phone call</option>
        </select>
      </div>
      <div>
        <label htmlFor="a5" className="mb-[5px] block text-sm font-semibold">
          Interested in
        </label>
        <select id="a5" name="interest" className={fieldClass} defaultValue="Retirement planning">
          <option>Retirement planning</option>
          <option>Investment review</option>
          <option>Tax planning</option>
          <option>Workshop registration</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="col-span-full">
        <label htmlFor="a6" className="mb-[5px] block text-sm font-semibold">
          Anything we should know?
        </label>
        <textarea id="a6" name="notes" rows={3} className={fieldClass} />
      </div>
      <div className="col-span-full">
        <button type="submit" className={btn}>
          Request My Consultation
        </button>
      </div>
    </form>
  );
}
