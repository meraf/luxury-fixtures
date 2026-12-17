"use client";

import { directionsUrl, mapEmbedUrl } from "@/lib/site-config";
import { useLang } from "./LangProvider";

// Full colour, borderless, no overlay. Fills the height of whatever column it is placed in.
export default function LocationMap({ lat, lng }: { lat: string; lng: string }) {
  const { T } = useLang();
  if (!lat || !lng) return null;
  return (
    <div className="flex h-full flex-col bg-[#050505]">
      <iframe
        title="Luxury Fixtures location map"
        src={mapEmbedUrl(lat, lng)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block min-h-[20rem] w-full flex-1 border-0 sm:min-h-[26rem]"
      />
      <div className="px-6 py-4 sm:px-8">
        <a href={directionsUrl(lat, lng)} target="_blank" rel="noopener noreferrer" className="lf-focus inline-block py-2 text-[11px] uppercase tracking-[0.22em] text-[#c9a66b] hover:text-[#ecd9a8]">
          {T("footer.directions")}
        </a>
      </div>
    </div>
  );
}
