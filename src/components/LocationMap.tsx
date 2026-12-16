import { SITE } from "@/lib/site";

// Full-colour, borderless, flush with whatever surrounds it. No frame, filter or overlay.
export default function LocationMap() {
  return (
    <div>
      <iframe
        title="Luxury Fixtures location map"
        src={SITE.mapEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-80 w-full border-0 sm:h-[24rem]"
      />
      <div className="bg-[#050505] px-6 py-4 sm:px-12">
        <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className="lf-focus text-[11px] uppercase tracking-[0.22em] text-[#c9a66b] hover:text-[#ecd9a8]">
          Get directions
        </a>
      </div>
    </div>
  );
}
