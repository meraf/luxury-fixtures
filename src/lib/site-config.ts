// Describes every piece of editable website content. Used by the public pages (to know what to read),
// by the API (to validate what may be saved) and by the staff "Website" screen (to build its forms).

export type FieldDef = { key: string; label: string; multiline?: boolean; hint?: string };
export type ItemDef = {
  section: string; // value stored in ContentItem.section
  noun: string; // "FAQ entry"
  titleLabel: string;
  bodyLabel?: string;
  imageLabel?: string;
  extraLabel?: string;
  extraHint?: string;
};
export type SectionDef = {
  id: string;
  group: "General" | "Home page" | "About page" | "Catalog page" | "Contact page";
  label: string;
  showKey?: string; // setting holding "1" or "0"
  fields: FieldDef[];
  items?: ItemDef;
};

export const SECTIONS: SectionDef[] = [
  {
    id: "contact", group: "General", label: "Contact details",
    fields: [
      { key: "contact.phone", label: "Phone number" },
      { key: "contact.email", label: "Email address" },
      { key: "contact.address1", label: "Address, line 1" },
      { key: "contact.address2", label: "Address, line 2" },
      { key: "contact.lat", label: "Map latitude", hint: "Right-click your shop in Google Maps to copy the coordinates." },
      { key: "contact.lng", label: "Map longitude" },
    ],
  },
  {
    id: "footer", group: "General", label: "Footer and map", showKey: "show.footerMap",
    fields: [
      { key: "footer.headline", label: "Footer headline" },
      { key: "footer.accent", label: "Footer headline (gold italic part)" },
    ],
  },
  { id: "hero", group: "Home page", label: "Top banner", fields: [
    { key: "hero.title", label: "Headline" }, { key: "hero.accent", label: "Headline (gold italic part)" }, { key: "hero.subtitle", label: "Subtitle", multiline: true },
  ] },
  {
    id: "promise", group: "Home page", label: "Promise", showKey: "show.promise",
    fields: [{ key: "promise.title", label: "Heading" }, { key: "promise.accent", label: "Heading (italic part)" }, { key: "promise.intro", label: "Intro text", multiline: true }],
    items: { section: "promise", noun: "promise", titleLabel: "Title", bodyLabel: "Description" },
  },
  {
    id: "rooms", group: "Home page", label: "Three rooms", showKey: "show.rooms",
    fields: [{ key: "rooms.title", label: "Heading" }, { key: "rooms.accent", label: "Heading (italic part)" }],
    items: { section: "room", noun: "room tile", titleLabel: "Name", bodyLabel: "One-line description", imageLabel: "Photo link", extraLabel: "Opens this category", extraHint: "Type a category name exactly, for example: Light fixtures" },
  },
  {
    id: "showcase", group: "Home page", label: "Pieces we’re proud of", showKey: "show.showcase",
    fields: [{ key: "showcase.title", label: "Heading" }, { key: "showcase.accent", label: "Heading (italic part)" }],
  },
  {
    id: "installation", group: "Home page", label: "Installation", showKey: "show.installation",
    fields: [
      { key: "installation.title", label: "Heading" }, { key: "installation.accent", label: "Heading (gold italic part)" },
      { key: "installation.intro", label: "Intro text", multiline: true }, { key: "installation.cta", label: "Button text" },
    ],
    items: { section: "service", noun: "service", titleLabel: "Title", bodyLabel: "Description" },
  },
  {
    id: "sizer", group: "Home page", label: "Chandelier size helper", showKey: "show.sizer",
    fields: [{ key: "sizer.title", label: "Heading" }, { key: "sizer.accent", label: "Heading (italic part)" }, { key: "sizer.intro", label: "Intro text", multiline: true }],
  },
  {
    id: "faq", group: "Home page", label: "Questions and answers", showKey: "show.faq",
    fields: [{ key: "faq.title", label: "Heading" }, { key: "faq.accent", label: "Heading (italic part)" }],
    items: { section: "faq", noun: "question", titleLabel: "Question", bodyLabel: "Answer" },
  },
  {
    id: "cta", group: "Home page", label: "Closing gold band (also on About)", showKey: "show.cta",
    fields: [{ key: "cta.title", label: "Heading" }, { key: "cta.accent", label: "Heading (italic part)" }],
  },
  { id: "about", group: "About page", label: "Top banner", fields: [
    { key: "about.title", label: "Headline" }, { key: "about.accent", label: "Headline (gold italic part)" }, { key: "about.intro", label: "Intro text", multiline: true },
  ] },
  {
    id: "values", group: "About page", label: "Values", showKey: "show.values", fields: [],
    items: { section: "value", noun: "value", titleLabel: "Title", bodyLabel: "Description" },
  },
  {
    id: "materials", group: "About page", label: "Materials", showKey: "show.materials",
    fields: [{ key: "materials.title", label: "Heading" }, { key: "materials.accent", label: "Heading (italic part)" }],
    items: { section: "material", noun: "material", titleLabel: "Name", bodyLabel: "Description", extraLabel: "Colour swatch (CSS)", extraHint: "For example: linear-gradient(135deg,#7d5f2c,#e6cd96)" },
  },
  {
    id: "timeline", group: "About page", label: "How a project unfolds", showKey: "show.timeline",
    fields: [{ key: "timeline.title", label: "Heading" }, { key: "timeline.accent", label: "Heading (italic part)" }],
    items: { section: "step", noun: "step", titleLabel: "Step name", bodyLabel: "Description" },
  },
  {
    id: "catalogpage", group: "Catalog page", label: "Catalog heading",
    fields: [{ key: "catalog.title", label: "Heading" }, { key: "catalog.accent", label: "Heading (italic part)" }, { key: "catalog.intro", label: "Intro text", multiline: true }],
  },
  {
    id: "contactpage", group: "Contact page", label: "Top banner and form", showKey: "show.contactForm",
    fields: [{ key: "contactpage.title", label: "Headline" }, { key: "contactpage.accent", label: "Headline (gold italic part)" }, { key: "contactpage.intro", label: "Intro text", multiline: true }],
  },
];

export const SETTING_KEYS = new Set(SECTIONS.flatMap((s) => [...s.fields.map((f) => f.key), ...(s.showKey ? [s.showKey] : [])]));
/** Accepts a known setting, or a known setting with an ".am" / ".om" suffix (the translated text). */
export const isSettingKey = (k: string) => SETTING_KEYS.has(k) || ((k.endsWith(".am") || k.endsWith(".om")) && SETTING_KEYS.has(k.slice(0, -3)) && !k.startsWith("show."));
export const ITEM_SECTIONS = new Set(SECTIONS.flatMap((s) => (s.items ? [s.items.section] : [])));

export type PublicItem = { id: number; title: string; body: string | null; image: string | null; extra: string | null; link: string | null; titleAm: string | null; titleOm: string | null; bodyAm: string | null; bodyOm: string | null };
export type PublicProduct = { id: number; name: string; desc: string; descAm: string | null; descOm: string | null; image: string; price: number; available: boolean; category: string };
export type SiteData = {
  s: Record<string, string>;
  items: Record<string, PublicItem[]>;
  products: PublicProduct[];
  categories: string[];
};

/** A section is shown unless its switch is explicitly "0". */
export const isOn = (s: Record<string, string>, key: string) => s[key] !== "0";
export const phoneHref = (p: string) => p.replace(/[^\d+]/g, "");
export const mapEmbedUrl = (lat: string, lng: string) => `https://maps.google.com/maps?q=${encodeURIComponent(lat)},${encodeURIComponent(lng)}&z=16&output=embed`;
export const directionsUrl = (lat: string, lng: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lat)},${encodeURIComponent(lng)}`;
