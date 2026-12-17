"use client";

import { useEffect, useState } from "react";
import { isOn, phoneHref, type SiteData } from "@/lib/site-config";
import { catLabel, tx } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

const field = "lf-focus mt-1 w-full border-b border-[#141414]/30 bg-transparent py-3 text-[17px] font-light placeholder:text-[#141414]/35";

export default function ContactClient({ d }: { d: SiteData }) {
  const { s, categories } = d;
  const { lang, T } = useLang();
  const S = (k: string) => tx(s, k, lang);
  // Topic keys stay English so the email we receive is always readable; only the labels are translated.
  const topics = [...categories, "Installation and site survey", "Something else"];
  const topicLabel = (t: string) => (t === "Installation and site survey" ? T("contact.topicInstall") : t === "Something else" ? T("contact.topicOther") : catLabel(t, lang));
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
    window.location.href = `mailto:${S("contact.email")}?subject=${encodeURIComponent("Enquiry: " + (item || topic))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const phone = s["contact.phone"] ?? "";
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] px-5 pb-16 pt-32 text-[#f6efe3] sm:px-12 sm:pb-24 sm:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 90% at 20% 0%, rgba(255,214,150,.28), transparent 70%)" }} />
        <div className="mx-auto grid max-w-[90rem] gap-8 sm:gap-10 lg:grid-cols-12">
          <h1 className="f-display lf-rise text-[3.4rem] font-light leading-[1.02] sm:text-8xl lg:col-span-7">{S("contactpage.title")} <span className="gold-text italic">{S("contactpage.accent")}</span></h1>
          {S("contactpage.intro") && <p className="max-w-md self-end text-base font-light leading-8 text-[#f6efe3]/70 lg:col-span-5">{S("contactpage.intro")}</p>}
        </div>
      </section>

      <section className="px-5 py-14 sm:px-12 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-14 sm:gap-20 lg:grid-cols-12">
          <dl className="space-y-8 sm:space-y-10 lg:col-span-4">
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">{T("contact.visit")}</dt><dd className="f-display mt-2 text-3xl font-light">{S("contact.address1")},<br />{S("contact.address2")}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">{T("contact.call")}</dt><dd className="f-display mt-2 text-3xl font-light"><a href={`tel:${phoneHref(phone)}`} className="lf-focus inline-block py-1 hover:text-[#8a6a35]">{phone}</a></dd></div>
            <div><dt className="text-xs uppercase tracking-[0.22em] text-[#8a6a35]">{T("contact.write")}</dt><dd className="f-display mt-2 break-all text-2xl font-light sm:text-3xl"><a href={`mailto:${S("contact.email")}`} className="lf-focus inline-block py-1 hover:text-[#8a6a35]">{S("contact.email")}</a></dd></div>
          </dl>

          {isOn(s, "show.contactForm") && (
            <div className="lg:col-span-8">
              {sent ? (
                <div className="lf-fade border border-[#c9a66b] p-7 sm:p-14">
                  <h2 className="f-display text-4xl font-light sm:text-5xl">{T("contact.readyTitle")}</h2>
                  <p className="mt-5 max-w-md text-base font-light leading-8 text-[#141414]/70">Your mail app should have opened with your message filled in. Press send there and we’ll reply soon. Nothing opened? Write to {S("contact.email")}, or call {phone}.</p>
                  <button onClick={() => setSent(false)} className="btn btn-ink lf-focus mt-8">{T("contact.edit")}</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-8 sm:space-y-9">
                  <div className="grid gap-8 sm:grid-cols-2 sm:gap-9">
                    <label className="block text-sm text-[#141414]/60">{T("contact.name")}<input name="name" required autoComplete="name" className={field} /></label>
                    <label className="block text-sm text-[#141414]/60">{T("contact.phone")}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} /></label>
                  </div>
                  <fieldset>
                    <legend className="mb-4 text-sm text-[#141414]/60">{T("contact.interested")}</legend>
                    <div className="flex flex-wrap gap-2">{topics.map((t) => (<button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)} className="chip lf-focus">{topicLabel(t)}</button>))}</div>
                  </fieldset>
                  {item && <p className="text-sm text-[#8a6a35]">{T("contact.about")} {item}</p>}
                  <label className="block text-sm text-[#141414]/60">{T("contact.message")}<textarea name="message" required rows={5} placeholder={T("contact.placeholder")} className={`${field} resize-y`} /></label>
                  <button type="submit" className="btn btn-gold lf-focus w-full sm:w-auto">{T("contact.send")}</button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
