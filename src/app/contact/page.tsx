"use client";

import { useEffect, useState } from "react";

const topics = ["Light fixtures", "Bathroom appliances", "Kitchen appliances", "Installation and site survey", "Something else"];
const MAP = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d985.7528698652003!2d38.912950!3d8.785137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDcnMDYuNSJOIDM4wrA1NCc0Ni42IkU!5e0!3m2!1sen!2set!4v1780319749313!5m2!1sen!2set";
const field = "lf-focus w-full rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-[15px] placeholder:text-white/35";

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [item, setItem] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const i = new URLSearchParams(window.location.search).get("item");
    if (i) setItem(i);
  }, []);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nInterested in: ${topic}${item ? ` (${item})` : ""}\n\n${f.get("message")}`;
    window.location.href = `mailto:concierge@luxury-fixtures.com?subject=${encodeURIComponent("Enquiry: " + (item || topic))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="px-6 pb-24 pt-40 sm:px-12">
      <div className="mx-auto grid max-w-[90rem] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="f-display lf-rise text-6xl leading-[1.02] sm:text-8xl">Let’s talk <span className="italic text-[#ffd98a]">light.</span></h1>
          <p className="mt-6 max-w-md text-base font-light leading-7 text-white/65">Tell us about the room and what you have in mind. We’ll come back with sizing, materials and a time for a site survey.</p>
          <dl className="mt-12 space-y-7 text-[15px]">
            <div><dt className="text-white/45">Showroom</dt><dd className="f-display mt-1 text-2xl">Dukem Condominium, Bishoftu, Ethiopia</dd></div>
            <div><dt className="text-white/45">Phone</dt><dd className="f-display mt-1 text-2xl"><a href="tel:+251900000000" className="lf-focus hover:text-[#ffd98a]">+251 900 000 000</a></dd></div>
            <div><dt className="text-white/45">Email</dt><dd className="f-display mt-1 break-all text-2xl"><a href="mailto:concierge@luxury-fixtures.com" className="lf-focus hover:text-[#ffd98a]">concierge@luxury-fixtures.com</a></dd></div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="lf-fade rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 sm:p-14">
              <h2 className="f-display text-5xl">Your email is ready.</h2>
              <p className="mt-5 max-w-md text-base font-light leading-7 text-white/70">Your mail app should have opened with your message filled in. Press send there and we’ll reply soon. Nothing opened? Write to concierge@luxury-fixtures.com.</p>
              <button onClick={() => setSent(false)} className="lf-focus mt-8 rounded-full border border-white/25 px-6 py-2.5 text-sm hover:border-[#ffd98a]">Edit message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm text-white/60">Your name<input name="name" required autoComplete="name" className={`${field} mt-2`} /></label>
                <label className="block text-sm text-white/60">Phone<input name="phone" type="tel" autoComplete="tel" className={`${field} mt-2`} /></label>
              </div>
              <fieldset>
                <legend className="mb-3 text-sm text-white/60">I’m interested in</legend>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}
                      className={`lf-focus rounded-full border px-4 py-2 text-sm transition-colors ${topic === t ? "border-[#ffd98a] bg-[#ffd98a] text-[#0b1013]" : "border-white/20 text-white/70 hover:border-white/50"}`}>{t}</button>
                  ))}
                </div>
              </fieldset>
              {item && <p className="text-sm text-[#ffd98a]">About: {item}</p>}
              <label className="block text-sm text-white/60">Your message<textarea name="message" required rows={5} placeholder="Room size, ceiling height, style, timing…" className={`${field} mt-2 resize-y`} /></label>
              <button type="submit" className="lf-focus rounded-full bg-[#ffd98a] px-8 py-3.5 text-sm font-medium text-[#0b1013] transition-colors hover:bg-white">Send message</button>
            </form>
          )}
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-[90rem] overflow-hidden rounded-[2rem]">
        <iframe title="Showroom location" src={MAP} loading="lazy" className="h-80 w-full border-0 opacity-85 [filter:grayscale(1)_invert(.92)_contrast(.9)]" />
      </div>
    </div>
  );
}
