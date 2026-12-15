"use client";

import { useEffect, useState } from "react";

const topics = ["Light fixtures", "Bathroom appliances", "Kitchen appliances", "Installation and site survey", "Something else"];
const MAP = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d985.7528698652003!2d38.912950!3d8.785137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDcnMDYuNSJOIDM4wrA1NCc0Ni42IkU!5e0!3m2!1sen!2set!4v1780319749313!5m2!1sen!2set";
const field = "lf-focus mt-1 w-full border-b border-[#2a211c]/30 bg-transparent py-3 text-[17px] font-light placeholder:text-[#2a211c]/35";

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
    <div>
      <section className="relative isolate overflow-hidden bg-[#1d1613] px-6 pb-24 pt-44 text-[#f6efe3] sm:px-12">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 90% at 20% 0%, rgba(255,214,150,.28), transparent 70%)" }} />
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-12">
          <h1 className="f-display lf-rise text-6xl font-light leading-[1.02] sm:text-8xl lg:col-span-7">Let’s talk <span className="gold-text italic">light.</span></h1>
          <p className="max-w-md self-end text-base font-light leading-8 text-[#f6efe3]/70 lg:col-span-5">Tell us about the room and what you have in mind. We’ll come back with sizing, materials and a time for a site survey.</p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-20 lg:grid-cols-12">
          <dl className="space-y-10 lg:col-span-4">
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">Visit</dt><dd className="f-display mt-2 text-3xl font-light">Dukem Condominium,<br />Bishoftu, Ethiopia</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">Call</dt><dd className="f-display mt-2 text-3xl font-light"><a href="tel:+251900000000" className="lf-focus hover:text-[#8a6a35]">+251 900 000 000</a></dd></div>
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">Write</dt><dd className="f-display mt-2 break-all text-3xl font-light"><a href="mailto:concierge@luxury-fixtures.com" className="lf-focus hover:text-[#8a6a35]">concierge@luxury-fixtures.com</a></dd></div>
          </dl>

          <div className="lg:col-span-8">
            {sent ? (
              <div className="lf-fade border border-[#c9a66b] p-10 sm:p-14">
                <h2 className="f-display text-5xl font-light">Your email is ready.</h2>
                <p className="mt-5 max-w-md text-base font-light leading-8 text-[#2a211c]/70">Your mail app should have opened with your message filled in. Press send there and we’ll reply soon. Nothing opened? Write to concierge@luxury-fixtures.com.</p>
                <button onClick={() => setSent(false)} className="btn btn-ink lf-focus mt-8">Edit message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-9">
                <div className="grid gap-9 sm:grid-cols-2">
                  <label className="block text-sm text-[#2a211c]/60">Your name<input name="name" required autoComplete="name" className={field} /></label>
                  <label className="block text-sm text-[#2a211c]/60">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
                </div>
                <fieldset>
                  <legend className="mb-4 text-sm text-[#2a211c]/60">I’m interested in</legend>
                  <div className="flex flex-wrap gap-2">{topics.map((t) => (<button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)} className="chip lf-focus">{t}</button>))}</div>
                </fieldset>
                {item && <p className="text-sm text-[#8a6a35]">About: {item}</p>}
                <label className="block text-sm text-[#2a211c]/60">Your message<textarea name="message" required rows={5} placeholder="Room size, ceiling height, style, timing…" className={`${field} resize-y`} /></label>
                <button type="submit" className="btn btn-gold lf-focus">Send message</button>
              </form>
            )}
          </div>
        </div>
        <div className="mx-auto mt-24 max-w-[90rem] border border-[#c9a66b]/40 p-2">
          <iframe title="Location" src={MAP} loading="lazy" className="h-96 w-full border-0 [filter:grayscale(.6)_sepia(.2)]" />
        </div>
      </section>
    </div>
  );
}
